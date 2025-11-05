import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const { fileType } = await req.json();

    const response = await fetch("https://api.uploadthing.com/v1/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.UPLOADTHING_SECRET}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        files: [{ name: "file", type: fileType }],
      }),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get upload URL" });
  }
}
