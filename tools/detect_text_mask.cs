using System;
using System.Drawing;
using System.Drawing.Imaging;

class DetectMask {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap maskBmp = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    
                    // Check if pixel is the cream text
                    // The text has high brightness and low color distance to cream (R~225, G~200, B~175)
                    // Let's test a color condition:
                    // Text is R >= 180, G >= 160, B >= 135 and (R - G < 45)
                    // But wait, the model's suit is also beige!
                    // Where is the model? The model is in the middle: x between ~230 and ~520, and y > 30.
                    bool isText = false;
                    
                    // Outside the model's bounding box:
                    if (x < 240 || x > 510) {
                        // Any pixel with brightness significantly above the studio wall
                        // Studio wall here has R < 165
                        if (c.R > 175 && c.G > 145 && c.B > 110) {
                            isText = true;
                        }
                    } else {
                        // Inside the middle area (x between 240 and 510):
                        // Only text in the background, not the suit!
                        // Let's see: where does text appear in the middle?
                        // y < 140 (around head and shoulders)
                        // Above head (y < 45): definitely background
                        if (y < 45 && c.R > 175 && c.G > 145 && c.B > 110) {
                            isText = true;
                        }
                        // Between hair and neck/shoulder:
                        // The hair is dark (R < 100). The text "r" is bright cream.
                    }

                    if (isText) {
                        maskBmp.SetPixel(x, y, Color.White);
                    } else {
                        maskBmp.SetPixel(x, y, Color.Black);
                    }
                }
            }

            maskBmp.Save(@"c:\Users\sahil\Projects\IT\Expozeee\tools\text_mask.png", ImageFormat.Png);
            Console.WriteLine("Saved text_mask.png");
        }
    }
}
