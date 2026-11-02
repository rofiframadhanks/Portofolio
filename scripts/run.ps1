param(
  [ValidateSet('dev', 'build', 'start', 'typecheck', 'smoke')]
  [string]$Task = 'dev',
  [string]$NodePath
)
$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path -Parent $PSScriptRoot
$nodeCandidates = @()
if ($NodePath) { $nodeCandidates += $NodePath }
else {
  $nodeCandidates += @(Get-Command node -All -ErrorAction SilentlyContinue | ForEach-Object { $_.Source })
  $nodeCandidates += Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
}
$selectedNode = $null
foreach ($candidate in $nodeCandidates) {
  if (Test-Path -LiteralPath $candidate) {
    $version = & $candidate --version
    if ($version -match '^v24\.') { $selectedNode = $candidate; break }
  }
}
if (!$selectedNode) { throw 'Node.js 24 is required. Install Node 24 or provide -NodePath with its node.exe path.' }
$npmCommand = Get-Command npm.cmd -ErrorAction Stop
$npmCli = Join-Path (Split-Path -Parent $npmCommand.Source) 'node_modules/npm/bin/npm-cli.js'
if (!(Test-Path -LiteralPath $npmCli)) { throw 'npm CLI was not found beside npm.cmd. Install npm with Node.js.' }
$originalPath = $env:Path
Push-Location -LiteralPath $projectDirectory
try {
  $env:Path = (Split-Path -Parent $selectedNode) + ';' + $originalPath
  Write-Host ('Using Node ' + (& $selectedNode --version))
  & $selectedNode $npmCli run $Task
  $taskExitCode = $LASTEXITCODE
} finally {
  $env:Path = $originalPath
  Pop-Location
}
exit $taskExitCode
