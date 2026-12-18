using System;
using System.Drawing;
using System.Drawing.Imaging;

class Analyze {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\media_1791884616807_31b4f24f.png";
        // Also check if media_1791884616807_31b4f24f.png exists here or in brain
        if (!System.IO.File.Exists(refPath)) {
            refPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        }
        
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("Image size: " + bmp.Width + "x" + bmp.Height);
            Console.WriteLine("Top-left pixel: " + bmp.GetPixel(5, 5));
            Console.WriteLine("Top-center pixel: " + bmp.GetPixel(368, 5));
            Console.WriteLine("Top-right pixel: " + bmp.GetPixel(730, 5));
            Console.WriteLine("Hair center (368, 60): " + bmp.GetPixel(368, 60));
            Console.WriteLine("Face center (368, 90): " + bmp.GetPixel(368, 90));
            Console.WriteLine("Chest shirt (368, 160): " + bmp.GetPixel(368, 160));
            Console.WriteLine("Blazer left lapel (340, 180): " + bmp.GetPixel(340, 180));
            Console.WriteLine("Blazer right lapel (410, 180): " + bmp.GetPixel(410, 180));
            Console.WriteLine("Trousers lap (368, 250): " + bmp.GetPixel(368, 250));
            Console.WriteLine("Under chair (368, 320): " + bmp.GetPixel(368, 320));
            Console.WriteLine("Left shoe (270, 395): " + bmp.GetPixel(270, 395));
            Console.WriteLine("Floor between shoes (368, 395): " + bmp.GetPixel(368, 395));
            Console.WriteLine("Letter 'T' pixel (40, 100): " + bmp.GetPixel(40, 100));
        }
    }
}
