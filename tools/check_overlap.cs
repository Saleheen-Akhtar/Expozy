using System;
using System.Drawing;

class CheckOverlap {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            Console.WriteLine("Inspecting pixels above shoulders where l, o, r could appear (y < 135):");
            // Check region around left shoulder (x=270..330, y=30..135)
            int brightCountLeft = 0;
            for (int y = 30; y < 135; y++) {
                for (int x = 270; x < 330; x++) {
                    Color c = src.GetPixel(x, y);
                    if (c.R > 190 && c.G > 165 && c.B > 130) brightCountLeft++;
                }
            }
            Console.WriteLine("Bright text pixels near left shoulder (letter l): " + brightCountLeft);

            // Check region around right shoulder (x=410..485, y=30..135)
            int brightCountRight = 0;
            for (int y = 30; y < 135; y++) {
                for (int x = 410; x < 485; x++) {
                    Color c = src.GetPixel(x, y);
                    if (c.R > 190 && c.G > 165 && c.B > 130) brightCountRight++;
                }
            }
            Console.WriteLine("Bright text pixels near right shoulder (letter r): " + brightCountRight);
        }
    }
}
