import { gamesPage } from "../../_gameSite";

export const dynamic = "force-static";

export function GET() {
  return gamesPage(true, "low-tide");
}
