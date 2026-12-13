// Code Break for Windows: a native window (WinForms + WebView2) around the shared games in web\.
// No Electron and no network: the folder is mapped to the virtual host https://codebreak.example/
// (.example is reserved, so it can never be a real site). A real https origin, unlike file://, lets the
// page load ES modules and keep its settings.
//
//   CODEBREAK_SELFTEST=1        plays the three games in both languages, prints one line, exits
//   CODEBREAK_SHOTS=<folder>    with the self-test: also saves windows-home.png and windows-hangman.png there
using System.Runtime.InteropServices;
using System.Text.Json;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace CodeBreak;

internal static class Program
{
    [DllImport("kernel32.dll")]
    private static extern bool AttachConsole(int processId);

    [STAThread]
    private static int Main()
    {
        bool selfTest = Environment.GetEnvironmentVariable("CODEBREAK_SELFTEST") == "1";
        if (selfTest && !Console.IsOutputRedirected) AttachConsole(-1);     // print to the terminal that started us
        ApplicationConfiguration.Initialize();
        using var form = new MainForm(selfTest);
        Application.Run(form);
        return form.ExitCode;
    }
}

internal sealed class MainForm : Form
{
    private const string Host = "codebreak.example";
    private const string Origin = "https://codebreak.example/";

    private readonly WebView2 web = new() { Dock = DockStyle.Fill };
    private readonly bool selfTest;
    private bool finished;
    public int ExitCode { get; private set; }

    public MainForm(bool selfTest)
    {
        this.selfTest = selfTest;
        Text = "Code Break";
        ClientSize = new Size(1240, 880);
        MinimumSize = new Size(440, 600);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Color.FromArgb(255, 127, 47);
        web.DefaultBackgroundColor = BackColor;
        try { Icon = Icon.ExtractAssociatedIcon(Environment.ProcessPath!); } catch { /* keep the default icon */ }
        Controls.Add(web);
        Load += async (_, _) => await StartAsync();
        if (selfTest)
        {   // never hang
            var timer = new System.Windows.Forms.Timer { Interval = 120_000 };
            timer.Tick += (_, _) => Finish("selftest: FAIL timeout", 1);
            timer.Start();
        }
    }

    private async Task StartAsync()
    {
        try
        {
            string data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "CodeBreak", "WebView2");
            await web.EnsureCoreWebView2Async(await CoreWebView2Environment.CreateAsync(null, data));
        }
        catch (Exception ex)
        {
            if (selfTest) { Finish("selftest: FAIL WebView2: " + ex.Message, 1); return; }
            MessageBox.Show(this, "Code Break needs the Microsoft Edge WebView2 Runtime.\n" +
                "It is part of Windows 11. On Windows 10, install it from:\nhttps://developer.microsoft.com/microsoft-edge/webview2/\n\n" + ex.Message,
                "Code Break", MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
            return;
        }

        var core = web.CoreWebView2;
        core.SetVirtualHostNameToFolderMapping(Host, Path.Combine(AppContext.BaseDirectory, "web"), CoreWebView2HostResourceAccessKind.DenyCors);
        core.Settings.IsStatusBarEnabled = false;
        core.Settings.AreDefaultContextMenusEnabled = false;
        core.Settings.AreBrowserAcceleratorKeysEnabled = false;
        core.Settings.AreDevToolsEnabled = false;
        core.Settings.IsPasswordAutosaveEnabled = false;
        core.Settings.IsGeneralAutofillEnabled = false;
        core.DocumentTitleChanged += (_, _) => { if (core.DocumentTitle.Length > 0) Text = core.DocumentTitle; };

        /* stay inside the app; real links open in the default browser */
        core.NavigationStarting += (_, e) =>
        {
            if (e.Uri.StartsWith(Origin, StringComparison.OrdinalIgnoreCase)) return;
            e.Cancel = true;
            OpenExternal(e.Uri);
        };
        core.NewWindowRequested += (_, e) => { e.Handled = true; OpenExternal(e.Uri); };

        core.WebMessageReceived += async (_, e) =>
        {
            if (!selfTest) return;
            try { await ReportSelfTestAsync(e.TryGetWebMessageAsString()); }
            catch (Exception ex) { Finish("selftest: FAIL bad answer: " + ex.Message, 1); }
        };
        core.NavigationCompleted += async (_, e) =>
        {
            web.Focus();
            if (!selfTest) return;
            if (!e.IsSuccess) { Finish("selftest: FAIL page did not load (" + e.WebErrorStatus + ")", 1); return; }
            for (int i = 0; i < 150; i++)
            {
                if (await core.ExecuteScriptAsync("window.codeBreakReady === true") == "true")
                {
                    await core.ExecuteScriptAsync("window.codeBreakSelfTest().then(function (r) { window.chrome.webview.postMessage(r); })");
                    return;
                }
                await Task.Delay(100);
            }
            Finish("selftest: FAIL page did not start", 1);
        };

        core.Navigate(Origin + "index.html");
    }

    private static void OpenExternal(string uri)
    {
        if (!uri.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) return;
        try { System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo(uri) { UseShellExecute = true }); } catch { /* nothing to do */ }
    }

    /* ---------- self-test ---------- */
    private async Task ReportSelfTestAsync(string text)
    {
        using var doc = JsonDocument.Parse(text);
        bool ok = doc.RootElement.GetProperty("ok").GetBoolean();
        if (Environment.GetEnvironmentVariable("CODEBREAK_SHOTS") is { Length: > 0 } folder)
        {
            await ShootAsync(Path.Combine(folder, "windows-home.png"));
            await web.CoreWebView2.ExecuteScriptAsync("document.querySelector('[data-act=open][data-v=hangman]').click(); document.querySelector('[data-act=start]').click()");
            for (int i = 0; i < 200 && await web.CoreWebView2.ExecuteScriptAsync("document.body.dataset.screen === 'hang'") != "true"; i++) await Task.Delay(100);
            await ShootAsync(Path.Combine(folder, "windows-hangman.png"));
        }
        Finish((ok ? "selftest: OK " : "selftest: FAIL ") + text, ok ? 0 : 1);
    }

    private async Task ShootAsync(string path)
    {
        await Task.Delay(1000);
        using var file = File.Create(path);
        await web.CoreWebView2.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png, file);
    }

    private void Finish(string line, int code)
    {
        if (finished) return;
        finished = true;
        Console.Out.WriteLine(line);
        Console.Out.Flush();
        ExitCode = code;
        Close();
    }
}
