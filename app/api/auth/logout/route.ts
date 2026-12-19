
import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: "با موفقیت خارج شدید.",
  });

  response.cookies.delete("roomio_access");
  response.cookies.delete("roomio_refresh");
  response.cookies.delete("roomio_role");

  return response;
}
