using System;
using System.Drawing;
using System.Drawing.Imaging;

class PerfectCutout {
    static float ShoulderLeftX(float y) {
        if (y < 42) return 999;
        if (y <= 70) return 348.0f; // Hair left
        if (y <= 115) return 342.0f; // Jaw / ear left
        if (y <= 135) return 342.0f - (y - 115.0f) * (27.0f / 20.0f); // 342 down to 315
        if (y <= 155) return 315.0f - (y - 135.0f) * (35.0f / 20.0f); // 315 down to 280
        if (y <= 180) return 280.0f - (y - 155.0f) * (8.0f / 25.0f);  // 280 down to 272
        if (y <= 260) return 268.0f; // Blazer sleeve / arm
        if (y <= 365) return 258.0f; // Trousers left
        return 222.0f; // Shoe left
    }

    static float ShoulderRightX(float y) {
        if (y < 42) return -1;
        if (y <= 70) return 398.0f; // Hair right
        if (y <= 115) return 400.0f; // Jaw / ear right
        if (y <= 135) return 400.0f + (y - 115.0f) * (30.0f / 20.0f); // 400 up to 430
        if (y <= 155) return 430.0f + (y - 135.0f) * (35.0f / 20.0f); // 430 up to 465
        if (y <= 180) return 465.0f + (y - 155.0f) * (10.0f / 25.0f); // 465 up to 475
        if (y <= 260) return 482.0f; // Blazer sleeve / arm
        if (y <= 365) return 512.0f; // Trousers right
        return 542.0f; // Shoe right
    }

    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            Bitmap result = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                float minX = ShoulderLeftX(y);
                float maxX = ShoulderRightX(y);

                for (int x = 0; x < w; x++) {
                    // Check if strictly outside model
                    if (y < 42 || x < minX || x > maxX) {
                        result.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }

                    // Check under chair seat (between legs):
                    // Space between legs is x in [330..430] and y in [285..370]
                    if (y >= 285 && y <= 370 && x >= 328 && x <= 432) {
                        bool isChromeBar = (x >= 328 && x <= 336) || (x >= 424 && x <= 432) || (y >= 360 && y <= 366);
                        if (!isChromeBar) {
                            result.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                            continue;
                        }
                    }

                    // Check floor outside shoes / contact shadow (y >= 390):
                    if (y >= 390) {
                        // Left shoe: x in [222..315]
                        // Right shoe: x in [450..542]
                        // Shadow under chair: x in [315..450]
                        bool isLeftShoe = (x >= 222 && x <= 315);
                        bool isRightShoe = (x >= 450 && x <= 542);
                        Color c = src.GetPixel(x, y);

                        if (!isLeftShoe && !isRightShoe) {
                            // Extract soft contact shadow under chair
                            if (c.R < 175) {
                                int intensity = Math.Max(0, 175 - c.R);
                                byte shadowA = (byte)Math.Min(200, intensity * 2.5);
                                result.SetPixel(x, y, Color.FromArgb(shadowA, 25, 18, 12));
                            } else {
                                result.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                            }
                            continue;
                        }
                    }

                    // Keep original model pixel
                    Color modelColor = src.GetPixel(x, y);

                    // Antialias outer edge (distance < 2px from boundary)
                    float distToEdge = Math.Min(x - minX, maxX - x);
                    byte alpha = 255;
                    if (distToEdge < 1.5f) {
                        alpha = (byte)(Math.Max(0.2f, distToEdge / 1.5f) * 255);
                    }

                    result.SetPixel(x, y, Color.FromArgb(alpha, modelColor.R, modelColor.G, modelColor.B));
                }
            }

            result.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_model_perfect.png", ImageFormat.Png);
            Console.WriteLine("Saved hero_character_model_perfect.png successfully!");
        }
    }
}
