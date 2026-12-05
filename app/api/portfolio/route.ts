import { publicIndex } from "../../lib/brett-portfolio/catalog";
export const dynamic = "force-static";
export function GET() {
  return Response.json(publicIndex);
}
