using System;
using System.Drawing;
using System.Drawing.Imaging;

class RefineCutout {
    static void Main() {
        string cutoutPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_clean_cutout.png";
        using (Bitmap bmp = new Bitmap(cutoutPath)) {
            int w = bmp.Width;
            int h = bmp.Height;

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = bmp.GetPixel(x, y);
                    if (c.A == 0) continue;

                    // 1. Remove letter 'l' on left
                    // Above left shoulder (y < 135): model head is at x >= 335
                    if (y < 135 && x < 335) {
                        bmp.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }
                    // Beside left arm (y in 135..260): model blazer arm starts at x >= 272
                    if (y >= 135 && y <= 260 && x < 272) {
                        bmp.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }

                    // 2. Remove letter 'r' on right
                    // Above right shoulder (y < 135): model head/neck ends at x <= 405
                    if (y < 135 && x > 405) {
                        bmp.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }
                    // Beside right arm (y in 135..260): model blazer arm ends at x <= 480
                    if (y >= 135 && y <= 260 && x > 480) {
                        bmp.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }

                    // 3. Remove background under chair seat (between legs)
                    // y between 285 and 375, x between 330 and 430
                    if (y >= 285 && y <= 375 && x >= 330 && x <= 430) {
                        // Check if pixel is chrome chair leg:
                        // Vertical chrome rungs are around x=330..336, x=424..430, and center horizontal bar around y=362
                        bool isChairPart = false;
                        // Chrome leg left
                        if (x >= 328 && x <= 338) isChairPart = true;
                        // Chrome leg right
                        if (x >= 422 && x <= 432) isChairPart = true;
                        // Horizontal chrome rung near y=360..365
                        if (y >= 360 && y <= 366) isChairPart = true;

                        // Also check color: chrome is either very dark or bright metallic highlight
                        // Background wall here is warm brown (R in 140..175, G in 105..140, B in 70..105)
                        if (!isChairPart) {
                            bmp.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                            continue;
                        }
                    }
                }
            }

            bmp.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_pure_layer.png", ImageFormat.Png);
            Console.WriteLine("Saved hero_character_pure_layer.png successfully!");
        }
    }
}
