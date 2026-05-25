import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { google } from "googleapis";

// 1. Give your robot arm a name!
const slidesRobotArm = new Server({
  name: "GoogleSlidesHelper",
  version: "1.0.0",
});

// 2. Teach the arm a special trick called "create_new_presentation"
slidesRobotArm.tool(
  "create_new_presentation",
  "Creates a brand new Google Slideshow",
  {
    title: { type: "string", description: "The title of the slideshow" }
  },
  async ({ title }) => {
    // 3. The robot logs into Google using your secret credentials
    const auth = new google.auth.GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/presentations']
    });
    const slides = google.slides({ version: 'v1', auth });

    // 4. The robot actually creates the slideshow!
    const response = await slides.presentations.create({
      title: title
    });

    return {
      content: [{ type: "text", text: `I made it! Your new presentation ID is: ${response.data.presentationId}` }]
    };
  }
);
