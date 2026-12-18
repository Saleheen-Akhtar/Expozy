using System;
using System.Collections.Generic;
using System.Drawing;

class FitBackground {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // Let's sample known clean background points:
            // Below text (y between 240 and 350):
            // x from 5 to 220 (left of model)
            // x from 520 to 730 (right of model)
            List<Point> cleanPoints = new List<Point>();
            for (int y = 240; y <= 350; y += 10) {
                for (int x = 10; x <= 220; x += 15) cleanPoints.Add(new Point(x, y));
                for (int x = 525; x <= 725; x += 15) cleanPoints.Add(new Point(x, y));
            }

            // Gaps between letters (y between 40 and 200):
            // Gap between T and a: x ~ 112..118, y ~ 60..120
            for (int y = 60; y <= 120; y += 15) {
                cleanPoints.Add(new Point(115, y));
            }
            // Gap between r and M: x ~ 485, y ~ 40..150
            for (int y = 40; y <= 150; y += 15) {
                cleanPoints.Add(new Point(485, y));
            }

            Console.WriteLine("Collected " + cleanPoints.Count + " clean background calibration points.");
            
            // Print average color and variance
            int sumR = 0, sumG = 0, sumB = 0;
            foreach (Point p in cleanPoints) {
                Color c = src.GetPixel(p.X, p.Y);
                sumR += c.R; sumG += c.G; sumB += c.B;
            }
            Console.WriteLine(string.Format("Avg Clean Bg Color: R={0:F1}, G={1:F1}, B={2:F1}", 
                (float)sumR / cleanPoints.Count, (float)sumG / cleanPoints.Count, (float)sumB / cleanPoints.Count));
        }
    }
}
