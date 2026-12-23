import MudClient from "./client";
import { marked } from "marked";
import {
  GMCPAutoLogin,
  GMCPChar,
  GMCPCharAfflictions,
  GMCPCharDefences,
  GMCPCharItems,
  GMCPCharOffer,
  GMCPCharPrompt,
  GMCPCharSkills,
  GMCPCharStatus,
  GMCPCharStatusAffectedBy,
  GMCPCharStatusConditions,
  GMCPCharStatusTimers,
  GMCPClientFile,
  GMCPClientFileTransfer,
  GMCPClientHaptics,
  GMCPClientHtml,
  GMCPClientKeystrokes,
  GMCPClientMedia,
  GMCPClientMidi,
  GMCPClientSpatial,
  GMCPClientSpeech,
  GMCPClientVehicle,
  GMCPClientWebPush,
  GMCPClientApps,
  GMCPClientTasks,
  GMCPCommChannel,
  GMCPCommLiveKit,
  GMCPCore,
  GMCPCoreSupports,
  GmcPIRESound,
  GMCPGroup,
  GMCPHelp,
  GMCPObjectProperties,
  GMCPLogging,
  GMCPRedirect,
  GMCPRoom,
} from "./gmcp";
import {
  DEFAULT_MCP_PACKAGES,
  McpAwnsRehash,
  McpAwnsStatus,
  McpAwnsTimezone,
  McpWorldMongooseLocation,
  McpNegotiate,
  McpSimpleEdit,
} from "./mcp/index";
import { usePreferences } from "./stores/preferencesStore";
import { useInputStore } from "./stores/inputStore";
import { useConnectionStore } from "./stores/connectionStore";
import { followStatus } from "./status/statusFeedback";
import { useOutputStore } from "./stores/outputStore";
import { useItemsStore } from "./stores/itemsStore";
import { useRoomStore } from "./stores/roomStore";
import { useMapStore } from "./stores/mapStore";
import { walkArrived, walkBlocked } from "./map/walker";
import { followGuide } from "./guideCall";

/**
 * How long the player's room and inventory must hold still before the command
 * list is asked for again. Building it costs the server a few hundred
 * milliseconds, so walking through several rooms asks once, at the end.
 */
export const COMMAND_REFRESH_DELAY_MS = 1500;

marked.setOptions({
  breaks: true,
  gfm: true,
});

function itemIds(items: { id: string }[]): string {
  return items.map((item) => item.id).join(" ");
}

function getLocalTimezoneIdentifier(): string {
  return new Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}

function syncTimezoneToServer(timezonePackage?: McpAwnsTimezone): void {
  if (!timezonePackage) {
    return;
  }
  if (!usePreferences.getState().general.syncTimezoneToServer) {
    return;
  }
  timezonePackage.sendTimezone({ timezone: getLocalTimezoneIdentifier() });
}

function syncLocationToServer(client: MudClient, locationPackage?: McpWorldMongooseLocation): void {
  if (!locationPackage) {
    return;
  }
  if (!usePreferences.getState().general.syncLocationToServer) {
    return;
  }
  const geolocation = globalThis.navigator?.geolocation;
  if (!geolocation?.getCurrentPosition) {
    return;
  }
  geolocation.getCurrentPosition(
    (position) => {
      if (!usePreferences.getState().general.syncLocationToServer) {
        return;
      }
      if (!client.connected) {
        return;
      }
      locationPackage.sendLocation({
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      });
    },
    (error) => {
      console.warn("Unable to read browser geolocation for MCP sync", error);
    },
    {
      enableHighAccuracy: false,
      maximumAge: 300000,
      timeout: 10000,
    },
  );
}

/**
 * Create a MudClient with all GMCP and MCP packages registered.
 * Shared across all modes (telnet, WASM local, WASM host, guest).
 */
export function createConfiguredClient(): MudClient {
  // VITE_MOO_URL points the client at another server, e.g. ws://localhost:8765
  // for a local Mongoose (npm run start:local).
  const server = new URL(import.meta.env.VITE_MOO_URL || "wss://mongoose.moo.mud.org:8765");
  const secure = server.protocol === "wss:";
  const client = new MudClient(server.hostname, Number(server.port) || (secure ? 443 : 80), secure);
  // GMCP packages
  const clientFileTransfer = client.gmcp.register(GMCPClientFileTransfer);
  client.configureFileTransfer(clientFileTransfer);
  client.configureLatency(client.gmcp.register(GMCPCore));
  client.gmcp.register(GMCPClientMedia);
  client.gmcp.register(GmcPIRESound);
  client.gmcp.register(GMCPClientSpatial);
  client.gmcp.register(GMCPClientMidi);
  client.gmcp.register(GMCPClientSpeech);
  client.gmcp.register(GMCPClientWebPush);
  client.gmcp.register(GMCPClientKeystrokes);
  client.gmcp.register(GMCPCoreSupports);
  client.gmcp.register(GMCPCommChannel);
  client.gmcp.register(GMCPCommLiveKit);
  client.gmcp.register(GMCPAutoLogin);
  const clientHtml = client.gmcp.register(GMCPClientHtml);
  client.gmcp.register(GMCPClientFile);
  client.gmcp.register(GMCPCharItems);
  client.gmcp.register(GMCPCharStatus);
  const char = client.gmcp.register(GMCPChar);
  client.gmcp.register(GMCPCharOffer);
  client.gmcp.register(GMCPCharPrompt);
  client.gmcp.register(GMCPCharStatusAffectedBy);
  client.gmcp.register(GMCPCharStatusConditions);
  client.gmcp.register(GMCPCharStatusTimers);
  client.gmcp.register(GMCPCharAfflictions);
  client.gmcp.register(GMCPCharDefences);
  client.gmcp.register(GMCPCharSkills);
  client.gmcp.register(GMCPGroup);
  client.gmcp.register(GMCPLogging);
  client.gmcp.register(GMCPRedirect);
  const room = client.gmcp.register(GMCPRoom);
  client.gmcp.register(GMCPClientHaptics);
  client.gmcp.register(GMCPClientVehicle);
  client.gmcp.register(GMCPHelp);
  client.gmcp.register(GMCPObjectProperties);
  client.gmcp.register(GMCPClientApps);
  client.gmcp.register(GMCPClientTasks);

  // The automap learns each room as the player enters it and drives map walks.
  room.on("info", (data) => {
    useMapStore.getState().recordVisit(data);
    walkArrived(client, data.num);
  });
  room.on("wrongDir", (direction) => walkBlocked(direction));
  // On a guided route, the exit to take calls from its doorway.
  client.registerCleanup(followGuide(client));

  char.on("name", (data) => {
    useMapStore.getState().setOwner(`${client.runtimeNamespace}|${data.uuid || data.name}`);
    client.gmcp.require('Auth.Autologin').confirmPlayer(data.uuid ?? '');
    useConnectionStore.getState().setStatusText(`Logged in as ${data.fullname}`);
    if (client.gmcp.markSessionReady()) {
      useConnectionStore.getState().setSessionReady(true);
    }
  });
  clientHtml.on("addHtml", (data) => useOutputStore.getState().addHtml(data.data.join("\n")));
  clientHtml.on("addMarkdown", (data) => {
    const generation = client.gmcp.generation;
    const html = marked(data.data.join("\n"));
    if (typeof html === "string") {
      useOutputStore.getState().addHtml(html.trimEnd());
      return;
    }
    html.then((renderedHtml) => {
      if (generation !== client.gmcp.generation) return;
      useOutputStore.getState().addHtml(renderedHtml.trimEnd());
    });
  });
  // MCP packages
  let negotiatePackage: McpNegotiate | undefined;
  let rehashPackage: McpAwnsRehash | undefined;
  let timezonePackage: McpAwnsTimezone | undefined;
  let locationPackage: McpWorldMongooseLocation | undefined;

  for (const PackageConstructor of DEFAULT_MCP_PACKAGES) {
    const mcpPackage = client.registerMcpPackage(PackageConstructor);
    if (mcpPackage instanceof McpNegotiate) {
      negotiatePackage = mcpPackage;
    }
    if (mcpPackage instanceof McpSimpleEdit) {
      client.configureEditors(mcpPackage);
    }
    if (mcpPackage instanceof McpAwnsRehash) {
      rehashPackage = mcpPackage;
      mcpPackage.on("commands", ({ commands }) => {
        useInputStore.getState().setVisibleCommands(commands);
      });
      mcpPackage.on("add", ({ commands }) => {
        useInputStore.getState().addVisibleCommands(commands);
      });
      mcpPackage.on("remove", ({ commands }) => {
        useInputStore.getState().removeVisibleCommands(commands);
      });
    }
    if (mcpPackage instanceof McpAwnsTimezone) {
      timezonePackage = mcpPackage;
    }
    if (mcpPackage instanceof McpWorldMongooseLocation) {
      locationPackage = mcpPackage;
    }
    if (mcpPackage instanceof McpAwnsStatus) {
      mcpPackage.on("statustext", (text) =>
        useConnectionStore.getState().setStatusText(text),
      );
    }
  }

  const unsubscribeGeneralPreferences = usePreferences.subscribe(
    (state) => state.general,
    (nextGeneralPreferences, previousGeneralPreferences) => {
      if (
        nextGeneralPreferences.syncTimezoneToServer !==
          previousGeneralPreferences.syncTimezoneToServer &&
        nextGeneralPreferences.syncTimezoneToServer &&
        client.connected
      ) {
        syncTimezoneToServer(timezonePackage);
      }
      if (
        nextGeneralPreferences.syncLocationToServer !==
          previousGeneralPreferences.syncLocationToServer &&
        nextGeneralPreferences.syncLocationToServer &&
        client.connected
      ) {
        syncLocationToServer(client, locationPackage);
      }
    },
  );
  client.registerCleanup(unsubscribeGeneralPreferences);

  negotiatePackage?.on("end", () => {
    syncTimezoneToServer(timezonePackage);
    syncLocationToServer(client, locationPackage);
    rehashPackage?.requestCommands();
  });

  // The commands a player can type depend on the room they stand in and on
  // what they carry, so a change to either asks for the list again. Things
  // arriving in the room are not followed: in a busy room that would ask
  // every time someone walked through.
  let commandRefreshTimer: ReturnType<typeof setTimeout> | undefined;
  const refreshCommandsSoon = () => {
    clearTimeout(commandRefreshTimer);
    commandRefreshTimer = setTimeout(() => {
      if (client.connected) {
        rehashPackage?.requestCommands();
      }
    }, COMMAND_REFRESH_DELAY_MS);
  };
  // The first room and the first inventory of a session are covered by the
  // request made when MCP negotiation ends.
  const unsubscribeRoom = useRoomStore.subscribe((state, previous) => {
    const room = state.roomInfo?.num;
    const previousRoom = previous.roomInfo?.num;
    if (room !== undefined && previousRoom !== undefined && room !== previousRoom) {
      refreshCommandsSoon();
    }
  });
  const unsubscribeInventory = useItemsStore.subscribe((state, previous) => {
    const carried = state.itemsByLocation.inv;
    const previouslyCarried = previous.itemsByLocation.inv;
    if (carried && previouslyCarried && itemIds(carried) !== itemIds(previouslyCarried)) {
      refreshCommandsSoon();
    }
  });
  client.registerCleanup(() => {
    unsubscribeRoom();
    unsubscribeInventory();
    clearTimeout(commandRefreshTimer);
  });
  // Status tones, heartbeat and spoken warnings follow Char.Vitals, Char.Effects and Char.Target.
  client.registerCleanup(followStatus(client.media.cacophony));

  return client;
}
