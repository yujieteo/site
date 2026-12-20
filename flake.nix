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
