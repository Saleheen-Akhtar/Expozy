using System;
using System.Drawing;
using System.Drawing.Imaging;

class InpaintTest {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap cleanBg = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            // Let's analyze each row for background color interpolation
            for (int y = 0; y < h; y++) {
                // Find clean background samples on the far left and far right
                // X=0 to 10 is background (except where T touches)
                // Actually, let's look at column 1: is it background?
                Color cLeft = src.GetPixel(2, y);
                Color cRight = src.GetPixel(w - 3, y);
                
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    cleanBg.SetPixel(x, y, c);
                }
            }
            
            Console.WriteLine("Inpaint test finished.");
        }
    }
}
