/** PUBLIC WEBSITE — public application downloads and local testing guidance only. */

export const downloads = {
  id: "downloads",
  title: "Download and test LieOptics",
  lead: "Choose the download for your operating system and processor. The packaged app includes its calculation engine; you do not need Python or Node.js to try it.",
  shortcut: { label: "Download and test the app", href: "#downloads" },
  instructions: "Each link opens the file in Google Drive. Click Download in Drive, save the file, then follow the instructions for your platform below.",
  platforms: [
    {
      title: "Windows · x64",
      compatibility: "For Windows PCs with an Intel or AMD 64-bit processor.",
      label: "Download Windows x64 (.exe)",
      href: "https://drive.google.com/file/d/12_xRaP_UOJzm2aaq7VAoHgYsLJR_CgV_/view?usp=sharing",
      steps: [
        "Open the downloaded .exe installer and follow the installation prompts, then launch LieOptics.",
        "This team build is unsigned. If SmartScreen blocks this trusted project download, choose More info → Run anyway.",
      ],
      code: "",
    },
    {
      title: "macOS · ARM64 (Apple Silicon)",
      compatibility: "For Macs with an Apple M-series chip. Check Apple menu → About This Mac → Chip.",
      label: "Download Mac ARM64 (.dmg)",
      href: "https://drive.google.com/file/d/1TvdboBaCiD3cuJB_GNgH0Ls1jQaaIoaJ/view?usp=sharing",
      steps: [
        "Open the .dmg, copy LieOptics to Applications, then launch it from Applications.",
        "This team build is not notarized. If macOS blocks this trusted project download, use System Settings → Privacy & Security → Open Anyway and confirm.",
      ],
      code: "",
    },
    {
      title: "macOS · x64 (Intel)",
      compatibility: "For Macs with an Intel processor. Check Apple menu → About This Mac → Processor.",
      label: "Download Mac x64 (.dmg)",
      href: "https://drive.google.com/file/d/14Ij7HJWp5SsHTNnPhu4dAxko5D3LwRAH/view?usp=sharing",
      steps: [
        "Open the .dmg, copy LieOptics to Applications, then launch it from Applications.",
        "This team build is not notarized. If macOS blocks this trusted project download, use System Settings → Privacy & Security → Open Anyway and confirm.",
      ],
      code: "",
    },
    {
      title: "Linux · x86-64",
      compatibility: "For 64-bit Intel or AMD Linux systems; the release is built on Ubuntu 22.04.",
      label: "Download Linux x86-64 (.AppImage)",
      href: "https://drive.google.com/file/d/1UDID5qolsl5jPNZdQNfGegHmh8AZuiY8/view?usp=sharing",
      steps: [
        "Open a terminal in the folder containing the download and run the commands below to allow execution and launch the app.",
        "If FUSE 2 support is missing, Ubuntu 22.04 may need the libfuse2 package installed by an administrator.",
      ],
      code: "chmod +x LieOptics-0.1.5-linux-x86_64.AppImage\n./LieOptics-0.1.5-linux-x86_64.AppImage",
    },
  ],
  test: {
    title: "Try your first analysis",
    steps: [
      "Launch LieOptics and wait a few seconds for Engine online. Keep Singlet selected in the Preset menu.",
      "Click Analyze. Check that first-order metrics and aberration results appear, then open Spot diagram to view the plotted results.",
      "Change a radius or thickness in Lens Sequence and click Analyze again. Use Save to create a .lieoptics.json project, then Open to load it again.",
    ],
    manual: { label: "Full user manual and troubleshooting", href: "/user-manual" },
  },
  source: {
    title: "Run locally from the source ZIP",
    label: "OpticalDesignToolFrontEnd Code ZipFile",
    href: "https://drive.google.com/file/d/1I7SOCCK6om9NP4nkhFVVffTeJbx60J7Z/view?usp=sharing",
    description: "For reviewing or testing the code, download this ZIP from Google Drive and extract it. The extracted LieOptics-OpticalDesignToolApplication folder is the project root; it contains bridge/, desktop/, and packaging/.",
    requirements: "Install Python 3.11 exactly, Node.js 22 or newer, and npm. Python 3.12+ is not supported by the calculation library. Open terminals in the extracted project root; the commands below run the desktop application with the real local calculation engine.",
    detailsLabel: "Show local development instructions",
    backendTitle: "1. Terminal one: set up and start the Python bridge",
    backendInstructions: "Choose the commands for your platform. Keep this terminal running while you use the app.",
    backendCommands: [
      {
        label: "macOS / Linux",
        code: "python3.11 -m venv .venv\n.venv/bin/python -m pip install -r packaging/requirements-engine.txt\n.venv/bin/python -m bridge.run --port 8000",
      },
      {
        label: "Windows (PowerShell)",
        code: "py -3.11 -m venv .venv\n.\\.venv\\Scripts\\python.exe -m pip install -r packaging/requirements-engine.txt\n.\\.venv\\Scripts\\python.exe -m bridge.run --port 8000",
      },
    ],
    desktopTitle: "2. Terminal two: install and launch the desktop app",
    desktopInstructions: "Open a second terminal in the same extracted project root, then run these commands. Allow npm to finish downloading the dependencies and Electron. The build prepares the Electron files before the development app opens.",
    desktopCode: "cd desktop\nnpm ci\nnpm run build\nnpm run dev",
    verifyTitle: "3. Connect, test, and stop",
    verifyInstructions: "Wait for Engine online, then follow Try your first analysis above. If the engine stays offline, confirm terminal one is still running and the app's Config → Bridge connection points to http://127.0.0.1:8000. When finished, close the app and press Ctrl+C in both terminals to stop the development processes.",
  },
} as const;
