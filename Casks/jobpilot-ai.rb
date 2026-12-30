cask "jobpilot-ai" do
  version "2.5.0"
  sha256 "e2b72e212702fc2518bd6b26dcd9b1c55b3b223a82c71c940fd4b5ed34d8a582"

  url "https://github.com/HardCoder404/homebrew-jobpilot/releases/download/v2.5.0/JobPilot-AI-2.5.0-arm64.dmg"
  name "JobPilot AI"
  desc "Match jobs, prepare applications and track receipts locally"
  homepage "https://github.com/HardCoder404/homebrew-jobpilot"

  depends_on arch: :arm64

  app "JobPilot AI.app"

  caveats <<~EOS
    This community beta has an ad hoc signature and is not notarized.
    macOS may block launch. Keep system security protections enabled.
  EOS
end
