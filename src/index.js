export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // เส้นทาง API สำหรับดึงและบันทึกข้อมูลลงฐานข้อมูล D1
    if (url.pathname === "/api/data") {
      if (request.method === "GET") {
        const { results } = await env.DB.prepare("SELECT * FROM farm_data").all();
        return Response.json(results);
      }
      if (request.method === "POST") {
        const { id, module, data } = await request.json();
        await env.DB.prepare(
          "INSERT INTO farm_data (id, module, data, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET data=excluded.data, updated_at=CURRENT_TIMESTAMP"
        ).bind(id, module, JSON.stringify(data)).run();
        return Response.json({ success: true });
      }
    }

    // สำหรับหน้าเว็บปกติ ให้แสดงไฟล์จากโฟลเดอร์ public
    return env.ASSETS.fetch(request);
  }
};
