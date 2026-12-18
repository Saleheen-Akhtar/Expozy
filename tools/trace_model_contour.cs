using System;
using System.Drawing;

class TraceContour {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            Console.WriteLine("Tracing model contour from y=45 to y=410:");
            for (int y = 45; y < 410; y += 15) {
                // Let's find first and last pixel belonging to the model on row y
                // Between x=220 and x=540:
                // Model is different from the studio background wall color!
                // For a given y, let's sample the clean background wall at x=180 (gap between a and i) or x=500
                Color bgL = src.GetPixel(15, y);
                Color bgR = src.GetPixel(w - 15, y);

                Console.WriteLine("y=" + y);
            }
        }
    }
}
