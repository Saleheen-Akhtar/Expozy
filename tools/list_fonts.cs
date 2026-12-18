using System;
using System.Drawing;
using System.Drawing.Text;

class ListFonts {
    static void Main() {
        InstalledFontCollection fonts = new InstalledFontCollection();
        foreach (FontFamily ff in fonts.Families) {
            string n = ff.Name;
            if (n.Contains("Serif") || n.Contains("Bodoni") || n.Contains("Garamond") || 
                n.Contains("Didot") || n.Contains("Playfair") || n.Contains("Georgia") || 
                n.Contains("Baskerville") || n.Contains("Cinzel") || n.Contains("Cambria") ||
                n.Contains("Palatino") || n.Contains("Times") || n.Contains("Century")) {
                Console.WriteLine("Font: " + n);
            }
        }
    }
}
