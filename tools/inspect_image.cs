using System;
using System.Drawing;

class Program {
    static void Main() {
        Bitmap bmp = new Bitmap(@"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png");
        Console.WriteLine("Image loaded: " + bmp.Width + "x" + bmp.Height);
        
        Console.WriteLine("TopLeft (5,5): " + bmp.GetPixel(5, 5));
        Console.WriteLine("Text T (20,50): " + bmp.GetPixel(20, 50));
        Console.WriteLine("Bg between T and a (115,50): " + bmp.GetPixel(115, 50));
        Console.WriteLine("Bg between a and i (228,50): " + bmp.GetPixel(228, 50));
        Console.WriteLine("Top Center (368,10): " + bmp.GetPixel(368, 10));
        Console.WriteLine("Hair (368,60): " + bmp.GetPixel(368, 60));
        Console.WriteLine("Suit shoulder (320,120): " + bmp.GetPixel(320, 120));
        Console.WriteLine("Floor (50,400): " + bmp.GetPixel(50, 400));
        Console.WriteLine("Floor under chair (368,390): " + bmp.GetPixel(368, 390));
    }
}
