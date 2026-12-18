using System;
using System.Drawing;

class CheckForehead {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            // Sample forehead center
            for (int y = 75; y <= 105; y += 5) {
                Color c = src.GetPixel(368, y);
                Console.WriteLine(string.Format("Forehead (368,{0}): R={1} G={2} B={3}", y, c.R, c.G, c.B));
            }
        }
    }
}
