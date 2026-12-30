cask "jobpilot-ai" do
  version "2.5.1"
  sha256 "63e4779b6ec509753f8e8dc911ac6bfcc6e66852b5300384b277182db82c0783"

  url "https://github.com/HardCoder404/homebrew-jobpilot/releases/download/v2.5.1/JobPilot-AI-2.5.1-arm64.dmg"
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
