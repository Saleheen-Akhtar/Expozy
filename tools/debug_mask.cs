using System;
using System.Drawing;

class DebugTextMask {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            // Check all pixels in head area: x in [330..415], y in [45..135]
            // Did any pixel get marked as text in our previous logic?
            for (int y = 45; y <= 135; y++) {
                for (int x = 330; x <= 415; x++) {
                    Color c = src.GetPixel(x, y);
                    if (c.R > 180 && c.G > 150 && c.B > 120) {
                        Console.WriteLine(string.Format("Bright pixel in head: ({0},{1}) R={2} G={3} B={4}", x, y, c.R, c.G, c.B));
                        return;
                    }
                }
            }
        }
    }
}
