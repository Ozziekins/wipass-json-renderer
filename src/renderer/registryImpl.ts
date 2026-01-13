import type { Registry } from "./registry";
import {
  LayoutBlock,
  TitleBlock,
  CardBlock,
  CompanyInfoBlock,
  SocialMediaBlock,
  StreamingBlock,
  AllStreamingBlock
} from "@/blocks";

export const registry: Registry = {
  Layout: LayoutBlock,
  Title: TitleBlock,
  Card: CardBlock,
  CompanyInfo: CompanyInfoBlock,
  SocialMedia: SocialMediaBlock,
  Streaming: StreamingBlock,
  AllStreaming: AllStreamingBlock
};
