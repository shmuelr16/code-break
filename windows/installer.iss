; Inno Setup script: per-user installer (no admin rights) with a Start menu shortcut.
; Built by .github/workflows/build.yml:  iscc /DSourceDir=<publish folder> /DOutDir=<folder> windows\installer.iss
#ifndef SourceDir
  #define SourceDir "..\out\Namespace"
#endif
#ifndef OutDir
  #define OutDir "..\out"
#endif

[Setup]
AppId={{B7A1F0D2-4C53-4E0E-9C1B-2F6D8E5A7713}
AppName=Namespace
AppVersion=1.0.0
AppPublisher=shmuelr16
AppPublisherURL=https://github.com/shmuelr16/namespace-game
DefaultDirName={localappdata}\Programs\Namespace
DisableProgramGroupPage=yes
DisableDirPage=yes
PrivilegesRequired=lowest
OutputDir={#OutDir}
OutputBaseFilename=Namespace-Setup
SetupIconFile=Namespace\app.ico
UninstallDisplayIcon={app}\Namespace.exe
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "{#SourceDir}\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion

[Icons]
Name: "{autoprograms}\Namespace"; Filename: "{app}\Namespace.exe"
Name: "{autodesktop}\Namespace"; Filename: "{app}\Namespace.exe"; Tasks: desktopicon

[Run]
Filename: "{app}\Namespace.exe"; Description: "{cm:LaunchProgram,Namespace}"; Flags: nowait postinstall skipifsilent
