import type MudClient from "../../client";
import { tellFailure } from "../../failures";
import { isSafeUrl } from "../../isSafeUrl";
import { inbound } from "../../protocol/messages";
import { gmcpJsonMessage } from "../messages";
import { GMCPMessage, GMCPPackage } from "../package";

export class FileDownload extends GMCPMessage {
  url: string = "";
}

const fileDownload = gmcpJsonMessage<"Download", FileDownload>("Download");

const GMCPClientFileBase = GMCPPackage.with({
  packageName: "Client.File",
  messages: [inbound(fileDownload)] as const,
});

export class GMCPClientFile extends GMCPClientFileBase {
  constructor(client: MudClient) {
    super(client);
    this.on("download", (data) => this.handleDownload(data));
  }

  handleDownload(data: FileDownload): void {
    console.log("[GMCPClientFile] Received download request:", data);
    if (data.url) {
      // Server-controlled URL: only open http(s)/mailto; reject javascript:/data:/etc.
      if (!isSafeUrl(data.url)) {
        console.warn("[GMCPClientFile] Blocked unsafe download URL:", data.url);
        tellFailure(`The game offered a download at an address this client does not open: ${data.url.slice(0, 200)}`);
        return;
      }
      window.open(data.url, "_blank", "noopener,noreferrer");
    }
  }
}
