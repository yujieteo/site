{
  description = "Dev and CI shell for teoyujie.org static site";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";
  };

  outputs = { nixpkgs, ... }:
    let
      systems = [ "aarch64-darwin" "x86_64-linux" ];
      forAll = f: builtins.listToAttrs (map (system: { name = system; value = f system; }) systems);
    in
    {
      devShells = forAll (system:
        let
          pkgs = nixpkgs.legacyPackages.${system};
          bunAssets = {
            aarch64-darwin = { name = "darwin-aarch64"; hash = "sha256-wkDX8My5DCY6hJ/NsJt+5iYw2SE0jtaq/ahrnVd7xRA="; };
            x86_64-linux = { name = "linux-x64"; hash = "sha256-v4zL+ysLgBWeD5ptFcVTF63YB3U028YTCj7bUvzLOVw="; };
          };
          bunVersion = "1.4.4";
          bun = pkgs.bun.overrideAttrs {
            version = bunVersion;
            src = pkgs.fetchurl {
              url = "https://github.com/oven-sh/bun/releases/download/bun-v${bunVersion}/bun-${bunAssets.${system}.name}.zip";
              inherit (bunAssets.${system}) hash;
            };
          };
          python = pkgs.python3.withPackages (ps: [
            ps.numpy
            ps.openpyxl
            ps.beautifulsoup4
            ps.feedparser
            ps.duckdb
            ps.frictionless
          ]);
        in
        {
          default = pkgs.mkShellNoCC {
            packages = with pkgs; [
              bun
              python
              ruff
              shellcheck
              libxml2
              sqlite
              gawk
              validator-nu
            ];
            CHECK_PYTHON = "${python}/bin/python3";
            CHECK_RUFF = "${pkgs.ruff}/bin/ruff";
            CHECK_FRICTIONLESS = "${python}/bin/frictionless";
            CHECK_VNU = "${pkgs.validator-nu}/bin/vnu";
          };
        });
    };
}
