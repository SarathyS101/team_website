/** PUBLIC WEBSITE — publishable user and administrator guidance only. */

export type ManualTopic = {
  title: string;
  paragraphs?: readonly string[];
  steps?: readonly string[];
  code?: string;
  links?: readonly { label: string; href: string }[];
};

export type ManualSection = {
  id: string;
  title: string;
  lead: string;
  topics: readonly ManualTopic[];
};

const source = "https://github.com/hausenshi/LieOptics/blob/74a5a94155d20c24472148bc5444c6951cfe7465";

export const userManual = {
  title: "D4. LieOptics user and administrator manual",
  description: "Quick start, lens design, analysis, optimization, project files, installation, and maintenance for LieOptics Desktop.",
  lead: "Start with a preset, run Analyze, and save your project. Use the task guides below when you need more detail; administrators can jump straight to installation and maintenance.",
  updatedLabel: "Updated",
  updated: "2026-12-06",
  contentsLabel: "Jump to a task",
  versionNote: "Reviewed against OpticalDesignToolApplication at commit 74a5a94. Revised with a quick start, exact button names, expected results, and separate administrator guidance to make the manual more intuitive in response to client feedback.",
} as const;

export const manualSections: readonly ManualSection[] = [
  {
    id: "quick-start",
    title: "Quick start: your first analysis",
    lead: "Already installed? Follow these steps. For a new machine, use Installation first.",
    topics: [
      {
        title: "Open → Analyze → Save",
        steps: [
          "Launch LieOptics and wait for Engine online. The app starts with a singlet lens; no account or separate server setup is needed for an installed release.",
          "Keep Singlet in the Preset menu for this first run. Other starting points are Doublet, Cooke Triplet, and Double Gauss.",
          "Click Analyze. Expect first-order metrics and the Aberrations, Spot diagram, and Optimization tabs below the always-visible Ray layout.",
          "Choose Spot diagram and select a field angle. Return to Aberrations to inspect the coefficient tables.",
          "Click Save, choose a location, and keep the suggested .lieoptics.json extension. Use Open to reopen this project later.",
        ],
        paragraphs: ["Next, change one radius or thickness in Lens Sequence, then click Analyze again to compare results. Save As keeps a separate copy of a design before you experiment."],
      },
    ],
  },
  {
    id: "documentation-plan",
    title: "Documentation plan and audiences",
    lead: "Each role has its own entry point, even when one person fills several roles.",
    topics: [
      {
        title: "Researchers and optical designers",
        paragraphs: ["Assumed skills: familiar with lens terminology and desktop scientific tools; programming is not required. Use the quick start and task guides to build systems, compare analyses, optimize parameters, and export results."],
      },
      {
        title: "Students and instructors",
        paragraphs: ["Assumed skills: basic file handling and introductory optics. Start with a preset and change one quantity at a time. The result guide expands the metric abbreviations so an instructor can explain what changed without requiring students to read source code. Teaching and installation are separate roles."],
      },
      {
        title: "Administrators and maintainers",
        paragraphs: ["Administrators can follow installation and file-management instructions without Python or Node.js knowledge. They need platform selection, first-run checks, restart, update, backup, and recovery guidance. Maintainers rebuilding the app need additional command-line, Git, Python, and Node.js experience; their instructions are separated below."],
      },
      {
        title: "How users receive help",
        paragraphs: ["This web manual provides a short first-run path followed by task-specific reference sections. In-app labels, units, inline validation, empty states, status indicators, and tooltips provide help at the point of use. Demonstration videos supplement the written steps; release notes provide version-specific download information. This combination suits a graphical scientific tool and makes reference information easy to revisit."],
        links: [
          { label: "LieOptics demonstration video", href: "https://drive.google.com/file/d/14dI_lZhIwOsOEuI2xMKgZRRfHixgxEof/view?usp=sharing" },
          { label: "Project releases and release notes", href: "https://github.com/hausenshi/LieOptics/releases" },
        ],
      },
    ],
  },
  {
    id: "lens-design",
    title: "Build or change a lens system",
    lead: "Lens Sequence is the left panel. Light travels from the top element to the bottom element.",
    topics: [
      {
        title: "Add, edit, and arrange elements",
        steps: [
          "Start from a Preset, or use Add surface and Add medium. A new element goes after the selected element, or at the end when none is selected.",
          "Expand a surface card to change Radius R in millimeters. Use Flat (plano) surface for a plane surface; Half-curvature c₂ is a read-only conversion, c₂ = 1/(2R).",
          "Set n₁ (before) and n₂ (after) to the materials on either side of a surface. Select catalog glass or enter a custom refractive index. Set Semi-diameter in millimeters, or leave it on auto.",
          "Expand a medium card to set Thickness d in millimeters and Material. Check that each gap and the materials on adjacent surfaces describe the intended physical sequence.",
          "Use the up/down buttons or drag handle to reorder elements. The card controls also duplicate or delete an element. Save a copy before major changes.",
        ],
        paragraphs: ["Ray layout updates as you edit when the engine is available. A geometry preview alone does not mean an analysis has run. Imported aspheric surfaces are preserved, but their coefficients cannot currently be edited in the GUI."],
      },
      {
        title: "Choose system and analysis settings",
        paragraphs: [
          "Open Config. Set the system name, entrance pupil diameter (0.01–1000 mm), and wavelength (200–2000 nm). Enter one to twelve field angles from 0° to 60°, separated by commas, then choose Apply.",
          "Analysis settings include Max Lie order (3–9), Rays across diameter (3–100), and Aperture fill ratio (0.01–1). Begin with the defaults; higher sampling can take longer. Click Analyze after changing settings when you need new coefficient and spot results.",
          "Leave Bridge connection settings at their defaults for the installed desktop app; it manages the local engine connection. A maintainer may use these settings for a separate development bridge. System name, pupil, and wavelength edits take effect as entered, so check them even if you close Config with Cancel.",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Run analysis and read results",
    lead: "Click Analyze after changing the design. Previous analysis stays visible and is marked out of date when the lens sequence changes.",
    topics: [
      {
        title: "First-order metrics",
        paragraphs: ["EFL is effective focal length, TTL is total track length, and BFL is back focal length, all displayed in millimeters. The f-number describes the focal ratio. Avg RMS spot is the mean root-mean-square spot radius across the analyzed fields, displayed in micrometers. Compare designs using the same wavelength, pupil, field angles, and sampling settings."],
      },
      {
        title: "Ray layout, Aberrations, and Spot diagram",
        paragraphs: [
          "Ray layout remains above the analysis tabs. Shaded regions represent glass, and the ray bundle is projected onto the y–z plane. Click SVG to export the drawing.",
          "Aberrations shows the five Seidel terms (spherical, coma, astigmatism, field curvature, and distortion) plus the full Lie coefficient table. Use the order filter and search to find coefficients.",
          "Spot diagram shows the selected field angle, ray intersections, centroid, and Airy disk reference. Scroll to zoom, drag to pan, and choose Reset view to restore the view. Click PNG to export an image. Compare the fields rather than judging the whole design from only the on-axis spot.",
          "Review any calculation warnings. If an out-of-date banner is visible, run Analyze again before interpreting or exporting analysis results; the live layout and saved analysis can represent different revisions of a design.",
        ],
      },
    ],
  },
  {
    id: "optimization",
    title: "Optimize a design",
    lead: "Save your starting point first. Optimization proposes a result; you decide when to apply it.",
    topics: [
      {
        title: "Choose variables, run, and apply",
        steps: [
          "In the element cards, enable Optimize R for a curved surface radius or Optimize d for a medium thickness. Enable at least one variable and give each variable a lower bound smaller than its upper bound. Flat-surface radius controls are disabled.",
          "Click Analyze, then open Optimization. Enter Target EFL and/or Target TTL in millimeters, or leave a target blank when you do not need it. Weights control the emphasis of the corresponding targets.",
          "Set Population size, Global iterations, and Local iterations. Start with the defaults. Use L1 merit is an optional alternative merit setting.",
          "Click Start optimization. Watch the loss chart, stage, status, and best loss. Switching result tabs keeps the job running; Cancel requests an early stop.",
          "When a result is available and the job is no longer running, choose Apply optimized system to replace the builder values. If you edited the design during the run, review the stale-result warning before replacing it.",
          "Click Analyze again to evaluate the applied design, inspect its metrics and plots, and Save As a new project for comparison.",
        ],
        paragraphs: ["A lower loss describes improvement for the chosen merit and constraints; it does not guarantee every optical property improves. If optimization fails, check for missing free variables, invalid bounds, and the displayed engine error before retrying."],
      },
    ],
  },
  {
    id: "files-and-exports",
    title: "Save, reopen, and export",
    lead: "Use project files to continue work; use exports for reports and other tools.",
    topics: [
      {
        title: "Project files",
        paragraphs: [
          "Save writes the current lens system and any analysis snapshot to a .lieoptics.json project. After the first save, Save updates that file; Save As chooses another file. On macOS use Command+S or Command+Shift+S; on Windows/Linux use Ctrl+S or Ctrl+Shift+S. Keep backups in a folder you control.",
          "Open restores a project and its saved results. Legacy system-only JSON files also open, but require Analyze to generate results. Analysis settings and optimization progress are not a complete session backup: record settings needed to reproduce a calculation. Saved analysis includes the request used for those results.",
          "The unsaved-change indicator means you should Save before closing, opening another project, or choosing another preset. Confirming a discard prompt loses those unsaved changes.",
        ],
      },
      {
        title: "Export formats",
        paragraphs: [
          "Choose Export, select a format, inspect the preview, and click Download. JSON (project) includes the system and available analysis; JSON (system) contains the design alone. Mathematica list and CSV (aberrations) require an analysis. CSV contains Seidel and Lie coefficient tables.",
          "Use PNG within Spot diagram and SVG within Ray layout for plot images. JSON can be exported before an analysis. Re-run Analyze first if the visible results are out of date.",
        ],
      },
    ],
  },
  {
    id: "installation",
    title: "Administrator: installation and verification",
    lead: "Installed releases bundle the Python calculation engine. End users do not need Python, Node.js, conda, or a separately deployed service.",
    topics: [
      {
        title: "Choose a platform and download",
        paragraphs: [
          "Download a published asset from the project Releases page, matching the machine: Windows x64 installer (.exe) or ZIP; macOS Apple Silicon arm64 or Intel x64 DMG/ZIP; Linux x86-64 AppImage. Source code ZIP downloads are not desktop installers.",
          "The release workflow targets Windows x64, macOS arm64, macOS Intel x64, and Ubuntu 22.04 x86-64. These are configured build and smoke-test environments, not a guarantee for every OS version. Windows/macOS packaged-app smoke checks are non-blocking, so review the selected release's workflow results. Client testing confirmed the software works according to plan; no additional client OS/version test matrix was supplied.",
          "Use a desktop computer with a display, keyboard, pointer, a writable project folder, and disk space for the app, engine, and saved files. No optical hardware is required. Formal minimum RAM/CPU requirements have not been established. Windows ARM, Linux ARM, mobile devices, and other Linux distributions are not covered by the current release matrix.",
        ],
        links: [
          { label: "Download a published release", href: "https://github.com/hausenshi/LieOptics/releases" },
          { label: "Check release build and smoke-test results", href: "https://github.com/hausenshi/LieOptics/actions/workflows/release.yml" },
        ],
      },
      {
        title: "Install and launch",
        steps: [
          "Windows: run the .exe installer and follow its location prompts, or extract the entire Windows ZIP and launch LieOptics.exe. Keep the bundled resources with the application.",
          "macOS: open the matching DMG, copy LieOptics into Applications, and launch it there. The team builds are not notarized. If macOS blocks a trusted project download, use System Settings → Privacy & Security → Open Anyway and confirm. Windows may similarly show More info → Run anyway for an unsigned trusted download.",
          "Linux: give the downloaded AppImage execute permission (file Properties → Permissions, or chmod +x followed by its actual filename), then launch it. Ubuntu 22.04 may need libfuse2 installed by an administrator.",
          "Wait for Engine online. Analyze Singlet, check that metrics and spot results appear, save a project, close the app, and reopen that project. This checks the calculation engine and writable file location on the new machine.",
        ],
        paragraphs: ["There are no application user accounts, administrator IDs, or passwords to provision. The desktop app starts a local engine and manages its session token automatically. Internet access is needed to download the release; local design and calculations do not require a remote calculation service."],
      },
    ],
  },
  {
    id: "maintenance",
    title: "Administrator: restart, update, and rebuild",
    lead: "Back up saved projects before replacing an installation. Installation changes and application data are separate from the project files you choose to save.",
    topics: [
      {
        title: "Restart, update, and remove",
        paragraphs: [
          "To restart or refresh the app, Save, quit it fully, and relaunch. The packaged engine starts automatically and stops with the app; there is no separate server to redeploy. If files are missing or the engine repeatedly fails, reinstall the complete release for the matching OS and architecture, then repeat the Singlet verification.",
          "There is no automatic updater. Back up .lieoptics.json and system JSON files, quit the app, download the new release, and replace or reinstall the application. Verify an analysis and reopen a backed-up project. Keep the prior release and project backups if a rollback is needed.",
          "Remove Windows installations through Settings → Apps, remove the macOS app from Applications, or remove the Linux AppImage. Preserve the saved projects separately; do not keep the only copy inside an installation folder.",
        ],
      },
      {
        title: "Build from source: experienced maintainers",
        paragraphs: [
          "Use Git, Python 3.11 exactly, Node.js 22 or newer, npm, and a native build machine for the target OS/architecture. Python 3.12+ cannot currently import the calculation library. Use the pinned packaging requirements, including NumPy below 2.0. Linux builds also need binutils and a Python 3.11 shared library; headless smoke checks use libfuse2, xvfb, and xauth.",
          "From a terminal, obtain the application branch and build the engine before packaging the desktop app. The following uses a Python 3.11 environment; on Windows, select that interpreter and activate the environment using your shell's equivalent commands.",
        ],
        code: "git clone --branch OpticalDesignToolApplication --single-branch https://github.com/hausenshi/LieOptics.git\ncd LieOptics\npython3.11 -m venv .venv\nsource .venv/bin/activate\npython -m pip install -r packaging/requirements-test.txt\npython -m pytest bridge/tests\npython packaging/build_engine.py\npython packaging/smoke_engine.py\ncd desktop\nnpm ci --ignore-scripts\nnpm run typecheck\nnpm test",
      },
      {
        title: "Package and verify the rebuilt app",
        paragraphs: [
          "From desktop/, run the command for the native target: npm run dist:win; npm run dist:mac -- --arm64; npm run dist:mac -- --x64; or npm run dist:linux. Outputs go to desktop/release/. Do not combine an engine built for one platform with an app for another.",
          "Run node ../packaging/e2e_smoke.mjs --app <path-to-packaged-executable> from desktop/, replacing the placeholder with the actual executable path. For macOS, use the binary inside LieOptics.app/Contents/MacOS/. For Linux, see the packaging guide's AppImage extraction and Xvfb instructions. Then perform the first-run verification above on the target machine.",
          "For a development session, start python -m bridge.run --port 8000 from the repository root with the Python environment active; in another terminal run npm run build and npm run dev from desktop/. This separate bridge is a source-development workflow; installed releases start their own engine.",
        ],
        links: [{ label: "Packaging, logs, release workflow, and detailed smoke-test instructions", href: `${source}/docs/packaging/README.md` }],
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting and limitations",
    lead: "Start with the visible message. Save your design before restarting or replacing the app.",
    topics: [
      {
        title: "Engine offline or repeated engine stops",
        paragraphs: ["Allow a few seconds for the engine to load. If it stays offline, quit and relaunch the complete installed app. You can edit a geometry preview offline, but fresh analysis and optimization need the engine. If restarting fails, ask the administrator to check engine.log: Windows %APPDATA%\\lieoptics-desktop\\logs\\engine.log; macOS ~/Library/Logs/lieoptics-desktop/engine.log. On Linux, the supervisor writes engine.log in Electron's application logs directory. Reinstall the correct complete release if bundled resources are missing."],
      },
      {
        title: "Invalid input, failed analysis, or an unexpected plot",
        paragraphs: ["Correct the field named by an inline error or engine message. Check field angles (0–60°, at most twelve), positive dimensions where required, material continuity, and optimization bounds. Try an unchanged Singlet preset to distinguish a design problem from an installation problem. Analysis results do not automatically recompute when geometry changes: click Analyze to clear an out-of-date result."],
      },
      {
        title: "A file will not open, or optimization cannot start",
        paragraphs: ["Open a LieOptics JSON project or system file, not a CSV, image, or Mathematica export. A damaged file or unsupported project version produces an error; recover a backup instead of overwriting the original. For optimization, run an analysis first, enable at least one Optimize R/d variable, and check every bound. Use Cancel before restarting a job. Imported aspheric surfaces remain read-only in the builder."],
      },
      {
        title: "Get help",
        paragraphs: ["When reporting a problem, include the app version, operating system and architecture, preset or non-sensitive example design, steps to reproduce, and the visible error. Review logs and files before sharing them. The project issue tracker is the public maintenance channel."],
        links: [{ label: "LieOptics issues", href: "https://github.com/hausenshi/LieOptics/issues" }],
      },
    ],
  },
  {
    id: "source-reference",
    title: "Implementation reference",
    lead: "The instructions above follow the application branch, rather than the earlier design mockup.",
    topics: [
      {
        title: "Reviewed source",
        paragraphs: ["These links pin the reviewed implementation so UI and packaging guidance can be checked when the application changes. Build configuration describes intended coverage; it does not substitute for release-specific test results."],
        links: [
          { label: "Application branch", href: "https://github.com/hausenshi/LieOptics/tree/OpticalDesignToolApplication" },
          { label: "Workspace and analysis tabs", href: `${source}/desktop/src/components/visualization/Workspace.tsx` },
          { label: "Configuration and input limits", href: `${source}/desktop/src/components/layout/ConfigModal.tsx` },
          { label: "Project file format and saving", href: `${source}/desktop/src/lib/fileio.ts` },
          { label: "Release targets and verification steps", href: `${source}/.github/workflows/release.yml` },
        ],
      },
    ],
  },
];
