// Static HTML bodies for /theorem-explorer/ and /theorem-learner/, wrapped by src/pages.ts.

const SHARED_CHROME_TOP = `<p id="notice" class="callout notice" role="status" aria-live="polite"></p>
<p id="export-status" class="note export-status" role="status" aria-live="polite"></p>`;

const SHARED_CHROME_BOTTOM = `<details class="tools no-print">
<summary>Tools and exports</summary>
<div class="toolbar" role="toolbar" aria-label="View and exports">
<button type="button" class="button" id="reset">Reset the view</button>
<button type="button" class="button" id="open-palette" aria-keyshortcuts="Control+K Meta+K">Commands (Ctrl+K)</button>
<button type="button" class="button" id="save-json">Save view JSON</button>
<label class="button press" for="load-json">Load view JSON</label>
<input type="file" id="load-json" class="visually-hidden" accept="application/json,.json">
<button type="button" class="button" id="copy-markdown">Copy Markdown record</button>
<button type="button" class="button" id="save-markdown">Save Markdown record</button>
</div>
</details>
<div id="undo" class="undo no-print" role="status" aria-live="polite" hidden><span id="undo-text"></span><button type="button" class="button" id="undo-do">Undo</button></div>
<dialog id="palette" class="palette" aria-label="Commands">
<label class="label" for="palette-input">Command</label>
<input id="palette-input" type="text" role="combobox" aria-controls="palette-list" aria-expanded="true" autocomplete="off">
<ul id="palette-list" role="listbox" aria-label="Matching commands"></ul>
</dialog>`;

export const THEOREM_EXPLORER_BODY = `<div class="theorem-app">
${SHARED_CHROME_TOP}
<p id="snapshot-line" class="note"></p>
<p id="loading" class="callout" role="status" aria-live="polite">Decoding the catalog. This takes a few seconds on a slow device.</p>

<div class="examples no-print" role="group" aria-label="Examples">
<span class="label">Examples:</span>
<button type="button" class="button" data-example="atlas-lodestars">Atlas Lodestars</button>
<button type="button" class="button" data-example="study-frontier">Study frontier</button>
<button type="button" class="button" data-example="reviewed-notes">Reviewed notes (258)</button>
<button type="button" class="button" data-example="calibration">Calibration cases</button>
<button type="button" class="button" data-example="tail-bounds">Tail bounds</button>
<button type="button" class="button" data-example="local-lemma">Union bound against the local lemma</button>
<button type="button" class="button" data-example="learn-probability">Learn probability</button>
<button type="button" class="button" data-example="azuma-path">Path to Azuma-Hoeffding</button>
<button type="button" class="button" data-example="atiyah-singer">Atiyah-Singer relations</button>
<button type="button" class="button" data-example="applied-fields">Application fields</button>
<button type="button" class="button" data-example="no-simplicity">Without simplicity</button>
<button type="button" class="button" data-example="concepts">Concept catalog</button>
<button type="button" class="button" data-example="spectral-tree">Prerequisite tree</button>
<button type="button" class="button" data-example="tag-popularity">Popularity by arXiv tag</button>
<button type="button" class="button" data-example="sources">Sources and rubric</button>
<button type="button" class="button" id="restore-view" hidden>Restore the saved view</button>
</div>

<nav class="tabs no-print" aria-label="Views">
<button type="button" class="button" data-field="view" value="learn">Learn next</button>
<button type="button" class="button" data-field="view" value="catalog">Catalog and scores</button>
<button type="button" class="button" data-field="view" value="concepts">Concepts</button>
<button type="button" class="button" data-field="view" value="compare">Comparisons</button>
<button type="button" class="button" data-field="view" value="connections">Connections and paths</button>
<button type="button" class="button" data-field="view" value="tree">Prerequisite tree</button>
<button type="button" class="button" data-field="view" value="fields">Fields over time</button>
<button type="button" class="button" data-field="view" value="popularity">Popularity by arXiv tag</button>
<button type="button" class="button" data-field="view" value="about">Sources and rubric</button>
</nav>

<section id="weights" class="card weights no-print" aria-label="Rubric weights">
<div class="row">
<label class="field">Weights
<select id="preset" data-field="preset">
<option value="balanced">Balanced</option>
<option value="practitioner">Practitioner</option>
<option value="researcher">Researcher</option>
<option value="custom">Custom</option>
</select></label>
<div id="custom-weights" class="weight-inputs" role="group" aria-label="Custom weights (0 excludes a component)">
<label>Effectiveness <input type="number" data-field="w_eff" min="0" max="100" step="1"></label>
<label>Research influence <input type="number" data-field="w_res" min="0" max="100" step="1"></label>
<label>Practical impact <input type="number" data-field="w_pra" min="0" max="100" step="1"></label>
<label>Reach <input type="number" data-field="w_rea" min="0" max="100" step="1"></label>
<label>Low hypothesis burden <input type="number" data-field="w_hyp" min="0" max="100" step="1"></label>
<label>Proof simplicity <input type="number" data-field="w_pro" min="0" max="100" step="1"></label>
<label>Application simplicity <input type="number" data-field="w_app" min="0" max="100" step="1"></label>
</div>
</div>
<p id="weights-line" class="note"></p>
<div id="concept-weights" class="weight-inputs" role="group" aria-label="Custom concept weights (0 excludes a component)" hidden>
<label>Unifying power <input type="number" data-field="cw_uni" min="0" max="100" step="1"></label>
<label>Research influence <input type="number" data-field="cw_res" min="0" max="100" step="1"></label>
<label>Practical impact <input type="number" data-field="cw_pra" min="0" max="100" step="1"></label>
<label>Reach <input type="number" data-field="cw_rea" min="0" max="100" step="1"></label>
<label>Low prerequisite burden <input type="number" data-field="cw_lpb" min="0" max="100" step="1"></label>
<label>Example accessibility <input type="number" data-field="cw_exa" min="0" max="100" step="1"></label>
<label>Computability <input type="number" data-field="cw_cmp" min="0" max="100" step="1"></label>
</div>
</section>

<!-- Learn next -->
<section id="view-learn" class="view" aria-labelledby="h-learn">
<h2 id="h-learn">Learn next</h2>
<div class="lab">
<div>
<p id="learn-summary" class="note"></p>
<ol id="recs" class="recs"></ol>
<details class="card">
<summary>Learning rules (te-learn/1)</summary>
<dl id="learn-rules" class="rules"></dl>
</details>
</div>
<div class="card">
<h3>Your profile</h3>
<div class="field"><span class="label">Learning depth</span>
<div class="seg" role="group" aria-label="Learning depth">
<button type="button" class="button" data-field="depth" value="understand">Understand</button>
<button type="button" class="button" data-field="depth" value="apply">Apply</button>
<button type="button" class="button" data-field="depth" value="prove">Prove</button>
</div></div>
<label class="field">Reader level
<select data-field="reader">
<option value="school">School</option>
<option value="undergrad">Undergraduate</option>
<option value="graduate">Graduate</option>
<option value="research">Research</option>
</select></label>
<div class="field"><span><label for="budget">Study budget:</label> <output data-field="budget"></output> (<span id="budget-band"></span>)</span>
<input id="budget" type="range" data-field="budget" min="1" max="5" step="1"></div>
<label class="field" for="interests">Interests (arXiv ids, comma-separated)</label>
<input id="interests" type="text" list="taxonomy-ids" placeholder="math.PR, stat, cs.LG" autocomplete="off">
<datalist id="taxonomy-ids"></datalist>
<p id="interests-line" class="note"></p>
<p class="label">Known results: <span id="known-count" class="num">0</span></p>
<div class="actions">
<button type="button" class="button" id="save-profile">Save profile JSON</button>
<label class="button press" for="load-profile">Load profile JSON</label>
<input type="file" id="load-profile" class="visually-hidden" accept="application/json,.json">
<button type="button" class="button" id="reset-known">Clear known results</button>
</div>
<p id="profile-status" class="note" role="status" aria-live="polite"></p>
</div>
</div>
</section>

<!-- Catalog -->
<section id="view-catalog" class="view" aria-labelledby="h-catalog">
<h2 id="h-catalog">Catalog and scores</h2>
<details id="filters" class="card filters" open>
<summary>Filters</summary>
<div class="filter-grid">
<label class="field wide">Search
<input id="q" type="search" autocomplete="off" placeholder="name, alias, concept, Lean name, category"></label>
<label class="field">Result type
<select data-field="rtype">
<option value="results">Named results (scored types)</option>
<option value="all">All records</option>
<option value="theorem">Theorem</option>
<option value="lemma">Lemma</option>
<option value="inequality">Inequality</option>
<option value="identity">Identity</option>
<option value="principle">Principle</option>
<option value="formula">Formula</option>
<option value="criterion">Criterion</option>
<option value="conjecture-proved">Proved conjecture</option>
<option value="construction">Construction</option>
<option value="classification">Classification</option>
<option value="other-result">Other result</option>
<option value="non-results">Not a result (definitions, topics)</option>
<option value="unscored">Unknown aggregate</option>
</select></label>
<label class="field">Atlas role
<select data-field="role">
<option value="any">Any role</option>
<option value="lodestar">Lodestar</option>
<option value="working_hub">Working Hub</option>
<option value="concrete_anchor">Concrete Anchor</option>
<option value="landmark">Destination Landmark</option>
<option value="infrastructure">Background Infrastructure</option>
<option value="archive">Corollary / Archive</option>
</select></label>
<label class="field">Study status
<select data-field="study">
<option value="any">Any status</option>
<option value="reviewed">Reviewed (258 with Q&amp;A notes)</option>
<option value="frontier">Study frontier (unreviewed Part I)</option>
<option value="unreviewed">Unreviewed (Atlas)</option>
</select></label>
<label class="field">Area (9) <select id="f-ladder" data-filter="ladder"></select></label>
<label class="field">Subfield (63) <select id="f-subfield" data-filter="subfield"></select></label>
<label class="field">Qual–Quant twin
<select data-field="twin">
<option value="any">Any</option>
<option value="paired">Has paired twin</option>
<option value="qualitative">Qualitative</option>
<option value="quantitative">Quantitative</option>
</select></label>
<label class="field">arXiv group <select id="f-grp" data-filter="grp"></select></label>
<label class="field">arXiv archive <select id="f-arch" data-filter="arch"></select></label>
<label class="field">arXiv category <select id="f-cat" data-filter="cat"></select></label>
<label class="field">Application category <select id="f-acat" data-filter="acat"></select></label>
<label class="field">Needed reader level at most
<select data-field="level">
<option value="any">Any</option><option value="school">School</option><option value="undergrad">Undergraduate</option><option value="graduate">Graduate</option><option value="research">Research</option>
</select></label>
<label class="field">Formalization
<select data-field="formal"><option value="any">Any</option><option value="formal">Linked to mathlib</option><option value="informal">Not linked to mathlib</option></select></label>
<label class="field">Source
<select data-field="source">
<option value="any">Any</option><option value="mathlib">mathlib</option><option value="wikidata">Wikidata</option><option value="wikipedia">Wikipedia</option><option value="nlab">nLab</option><option value="theoremsearch">TheoremSearch dataset</option><option value="theoremgraph">TheoremGraph</option><option value="freek100">Freek 100 list</option><option value="overview">mathlib overview</option><option value="undergrad">mathlib undergraduate list</option><option value="curated">Curated names</option><option value="arxiv">Named in arXiv papers</option>
</select></label>
<label class="field">Evidence completeness
<select data-field="ev"><option value="any">Any</option><option value="thin">Thin</option><option value="partial">Partial</option><option value="broad">Broad</option></select></label>
<label class="field">Assessment consistency
<select data-field="cons"><option value="any">Any</option><option value="single">One assessment</option><option value="consistent">Two, consistent</option><option value="disagreement">Two, disagreement</option></select></label>
<label class="field">Low hypothesis burden at least
<select data-field="min_hyp"><option value="0">Any</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label>
<label class="field">Proof simplicity at least
<select data-field="min_pro"><option value="0">Any</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label>
<label class="field">Application simplicity at least
<select data-field="min_app"><option value="0">Any</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label>
<label class="field">First use from year (0: any)
<input type="number" data-field="y0" min="0" max="2100" step="1"></label>
<label class="field">First use to year (2100: any)
<input type="number" data-field="y1" min="0" max="2100" step="1"></label>
<label class="field">Comparison case
<select data-field="incase"><option value="any">Any</option><option value="tail-binomial">Tail of a binomial</option><option value="existence-ksat">Existence for k-SAT</option><option value="union-three">Union of three events</option><option value="euler-genus-two">Euler characteristic, genus 2</option></select></label>
<label class="field">Known-result status
<select data-field="known"><option value="any">Any</option><option value="known">Known</option><option value="unknown">Not known</option></select></label>
</div>
<p class="note" id="search-help"></p>
</details>
<div class="chips-row">
<p id="filter-count" class="note" aria-live="polite"></p>
<ul id="chips" class="chips result-chips" aria-label="Active filters"></ul>
<button type="button" class="button" id="clear-filters">Reset filters</button>
</div>
<div class="row table-tools no-print">
<details class="cols">
<summary>Visible columns</summary>
<div id="col-boxes" class="col-boxes"></div>
</details>
<button type="button" class="button" id="save-csv">Save table CSV</button>
<button type="button" class="button" id="copy-csv">Copy table CSV</button>
</div>
<div id="table-wrap" class="table-wrap catalog-wrap" tabindex="0" role="region" aria-label="Catalog table: scroll for more rows">
<table id="catalog" class="catalog virtual-table">
<thead id="catalog-head"></thead>
<tbody id="catalog-body"></tbody>
</table>
</div>
<p class="note">Scores are 0 to 4 per component. u: unknown, na: not applicable. A weighted u or na makes the aggregate unknown; the interval shows its range with 0 and 4 in place of the missing scores. The table draws only the rows near the scroll position; every row stays available through search, sort and the CSV export.</p>
<figure>
<div class="card">
<svg id="effort-chart" class="chart" viewBox="0 0 640 300" role="img" aria-label="Aggregate score against judged effort band for the filtered results"></svg>
<p id="effort-note" class="note"></p>
<details><summary>Table: results per effort band and score range</summary><div id="effort-table"></div></details>
</div>
<figcaption>Impact against effort (ordinal; no ratio)</figcaption>
</figure>
<section id="formal-lib" class="card" aria-labelledby="h-formal" hidden>
<h3 id="h-formal">Formal library: every mathlib theorem</h3>
<p class="note">The pinned mathlib build holds these theorems, named and unnamed, with technical lemmas. They are measured, not scored: no judge assessed them, so they have no rubric score. A linked theorem is the formal statement of a catalog result. This list decodes only when you open it.</p>
<div class="row no-print">
<button type="button" class="button" id="formal-open">Show the formal library</button>
<label for="formal-q">Name or module contains</label>
<input id="formal-q" type="search" autocomplete="off" spellcheck="false" disabled>
<label for="formal-link">Show</label>
<select id="formal-link" disabled><option value="all">all theorems</option><option value="linked">linked to a catalog result</option><option value="unlinked">unnamed (no catalog result)</option></select>
</div>
<p id="formal-count" class="note" aria-live="polite"></p>
<div id="formal-wrap" class="table-wrap" tabindex="0" role="region" aria-label="Formal library table: scroll for more rows" hidden>
<table id="formal-table" class="catalog data">
<thead><tr><th scope="col">Declaration</th><th scope="col">Module</th><th scope="col">Hypotheses</th><th scope="col">Typeclasses</th><th scope="col">Data arguments</th><th scope="col">Statement tokens</th><th scope="col">Proof tokens</th><th scope="col">Proof term nodes</th><th scope="col">Uses sorry</th><th scope="col">Catalog result</th></tr></thead>
<tbody id="formal-body"></tbody>
</table>
</div>
</section>
</section>

<!-- Concepts -->
<section id="view-concepts" class="view" aria-labelledby="h-concepts">
<h2 id="h-concepts">Concepts</h2>
<p id="concepts-intro" class="note"></p>
<details class="card filters" open>
<summary>Filters</summary>
<div class="filter-grid">
<label class="field wide">Search
<input id="cq" type="search" autocomplete="off" placeholder="name, alias, kind, Lean name, nLab page, category"></label>
<label class="field">Assessment
<select data-field="cjudge"><option value="all">All concepts</option><option value="full">Full judge (definition, phrases, judged prerequisites)</option><option value="light">Light judge</option></select></label>
<label class="field">Kind
<select data-field="ckind"><option value="any">Any</option><option value="structure">Structure</option><option value="space">Space</option><option value="object">Object</option><option value="map">Map</option><option value="property">Property</option><option value="construction">Construction</option><option value="invariant">Invariant</option><option value="number-system">Number system</option><option value="logic">Logic</option><option value="relation">Relation</option><option value="other">Other</option></select></label>
<label class="field">arXiv tag (category, archive or group)
<input id="ctag" type="text" list="taxonomy-ids" placeholder="math.AT, math, hep" autocomplete="off"></label>
<label class="field">Needed reader level at most
<select data-field="clevel"><option value="any">Any</option><option value="school">School</option><option value="undergrad">Undergraduate</option><option value="graduate">Graduate</option><option value="research">Research</option></select></label>
<label class="field">Source
<select data-field="csrc"><option value="any">Any</option><option value="nlab">Has an nLab page</option><option value="mathlib">Has a mathlib declaration</option><option value="results">Named by a catalog result</option></select></label>
<label class="field">Sort by
<select data-field="csort"><option value="score">Aggregate score</option><option value="lo">Interval low end</option><option value="hi">Interval high end</option><option value="name">Name</option><option value="papers">arXiv papers that name it</option><option value="results">Catalog results that name it</option><option value="backlinks">nLab backlinks</option><option value="files">mathlib files that mention it</option><option value="level">Reader level</option><option value="uni">Unifying power</option><option value="res">Research influence</option><option value="pra">Practical impact</option><option value="rea">Reach</option><option value="lpb">Low prerequisite burden</option><option value="exa">Example accessibility</option><option value="cmp">Computability</option></select></label>
<div class="field"><span class="label">Direction</span>
<div class="seg" role="group" aria-label="Concept sort direction">
<button type="button" class="button" data-field="cdir" value="desc">Descending</button>
<button type="button" class="button" data-field="cdir" value="asc">Ascending</button>
</div></div>
</div>
</details>
<div class="chips-row">
<p id="concept-count" class="note" aria-live="polite"></p>
<ul id="concept-chips" class="chips" aria-label="Active concept filters"></ul>
<button type="button" class="button" id="clear-concept-filters">Reset filters</button>
</div>
<div class="row table-tools no-print">
<button type="button" class="button" id="save-concept-csv">Save concept CSV</button>
<button type="button" class="button" id="copy-concept-csv">Copy concept CSV</button>
</div>
<div id="concept-wrap" class="table-wrap" tabindex="0" role="region" aria-label="Concept table: scroll for more rows">
<table id="concept-table" class="catalog virtual-table concept-table">
<thead><tr><th scope="col">Concept</th><th scope="col">Kind</th><th scope="col">Score</th><th scope="col" title="Unifying power">uni</th><th scope="col" title="Research influence">res</th><th scope="col" title="Practical impact">pra</th><th scope="col" title="Reach">rea</th><th scope="col" title="Low prerequisite burden">lpb</th><th scope="col" title="Example accessibility">exa</th><th scope="col" title="Computability">cmp</th><th scope="col">Level</th><th scope="col">arXiv papers</th><th scope="col">Results</th><th scope="col">nLab backlinks</th><th scope="col">Categories</th></tr></thead>
<tbody id="concept-body"></tbody>
</table>
</div>
<p class="note">Scores are 0 to 4 per component (tc-rubric/1). u: unknown, na: not applicable. The full judge wrote a definition, search phrases and prerequisites for its concepts; the light judge scored the others, whose definition is the quoted nLab or mathlib text and whose prerequisites are the nLab Idea and Definition links. The table draws only the rows near the scroll position.</p>
<article id="concept" class="card result" aria-label="Selected concept"></article>
</section>

<!-- Comparisons -->
<section id="view-compare" class="view" aria-labelledby="h-compare">
<h2 id="h-compare">Comparisons</h2>
<div class="seg wrap" role="group" aria-label="Comparison case">
<button type="button" class="button" data-field="cmp" value="tail-binomial">Tail of a binomial</button>
<button type="button" class="button" data-field="cmp" value="existence-ksat">Existence for k-SAT</button>
<button type="button" class="button" data-field="cmp" value="union-three">Union of three events</button>
<button type="button" class="button" data-field="cmp" value="euler-genus-two">Euler characteristic, genus 2</button>
</div>
<div id="case"></div>
<h3>Pinned results</h3>
<div id="pinned"></div>
</section>

<!-- Connections -->
<section id="view-connections" class="view" aria-labelledby="h-connections">
<h2 id="h-connections">Connections and prerequisite paths</h2>
<label class="field" for="pick">Result
<input id="pick" type="text" list="result-names" autocomplete="off" placeholder="Type a result name"></label>
<datalist id="result-names"></datalist>
<div class="lab">
<div>
<h3>Prerequisite path</h3>
<div id="path"></div>
</div>
<figure>
<div class="card">
<svg id="graph" class="chart graph" viewBox="0 0 420 420" role="img" aria-label="The selected result and its related results, grouped by relation type"></svg>
<p class="note">The lists below give the same relations as text.</p>
</div>
<figcaption>Relations of the selected result</figcaption>
</figure>
</div>
<div id="relations"></div>
</section>

<!-- Prerequisite tree -->
<section id="view-tree" class="view" aria-labelledby="h-tree">
<h2 id="h-tree">Prerequisite tree</h2>
<div class="row">
<label class="field" for="troot">Root (a result or a concept)
<input id="troot" type="text" list="item-names" autocomplete="off" placeholder="Type a result or concept name"></label>
<datalist id="item-names"></datalist>
<div class="field"><span><label for="tdepth">Depth:</label> <output data-field="tdepth"></output></span>
<input id="tdepth" type="range" data-field="tdepth" min="1" max="8" step="1"></div>
<div class="field"><span class="label">Members</span>
<div class="seg wrap" role="group" aria-label="Tree members">
<button type="button" class="button" data-field="tshow" value="both">Results and concepts</button>
<button type="button" class="button" data-field="tshow" value="results">Results only</button>
<button type="button" class="button" data-field="tshow" value="concepts">Concepts only</button>
</div></div>
</div>
<p id="tree-summary" class="note"></p>
<figure>
<div class="card">
<div class="tree-scroll" tabindex="0" role="region" aria-label="Prerequisite tree drawing: scroll sideways for deeper levels"><svg id="tree-chart" class="chart tree" role="img" aria-label="The prerequisite tree; the outline below gives the same tree as text"></svg></div>
<p class="note">Squares are results, circles concepts. A filled mark is known. A dashed edge is documented or judged only; a solid edge has a formal reference in mathlib. An item met again is drawn once and referred to.</p>
</div>
<figcaption>The tree, root on the left, prerequisites to the right</figcaption>
</figure>
<div class="lab">
<div>
<h3>Outline</h3>
<div id="tree-outline"></div>
</div>
<div>
<h3>Study order</h3>
<p class="note">Every unknown item of the tree, each after the items it needs. Not a guaranteed curriculum.</p>
<ol id="tree-study" class="path"></ol>
</div>
</div>
</section>

<!-- Fields over time -->
<section id="view-fields" class="view" aria-labelledby="h-fields">
<h2 id="h-fields">Fields over time</h2>
<div class="row">
<label class="field">History
<select data-field="fview">
<option value="application">Documented applications</option>
<option value="influence">Research influence</option>
<option value="activity">Research activity (papers)</option>
<option value="utility">Utility-weighted (experimental)</option>
<option value="formal">Formal library</option>
<option value="capability">Capability</option>
<option value="assessment">Assessment history</option>
</select></label>
<label class="field">Categories
<select data-field="fby"><option value="theorem">Theorem categories</option><option value="application">Application categories</option></select></label>
<label class="field">Taxonomy level
<select data-field="flevel"><option value="group">Group</option><option value="archive">Archive</option><option value="category">Category</option></select></label>
<div class="field"><span class="label">Mode</span>
<div class="seg" role="group" aria-label="Evidence mode">
<button type="button" class="button" data-field="mode" value="historical">Historical</button>
<button type="button" class="button" data-field="mode" value="retrospective">Retrospective</button>
</div></div>
</div>
<div id="history"></div>
</section>

<!-- Popularity by arXiv tag -->
<section id="view-popularity" class="view" aria-labelledby="h-popularity">
<h2 id="h-popularity">Popularity by arXiv tag</h2>
<div class="row">
<label class="field wide" for="ptags">arXiv tags (categories, archives or groups, comma-separated, at most 12)
<input id="ptags" class="ptags" type="text" list="taxonomy-ids" autocomplete="off" placeholder="math.AG, math.PR, hep-th, cs.LG, q-fin, q-bio"></label>
<div class="field"><span class="label">Popularity of</span>
<div class="seg wrap" role="group" aria-label="Popularity of">
<button type="button" class="button" data-field="pkind" value="concepts">Concepts</button>
<button type="button" class="button" data-field="pkind" value="results">Results</button>
</div></div>
<div class="field"><span class="label">Measure</span>
<div class="seg wrap" role="group" aria-label="Popularity measure">
<button type="button" class="button" data-field="pmetric" value="rate">Rate per 10,000 papers</button>
<button type="button" class="button" data-field="pmetric" value="count">Paper count</button>
<button type="button" class="button" data-field="pmetric" value="lift">Lift over all papers</button>
</div></div>
<div class="field"><span><label for="pn">Rows:</label> <output data-field="pn"></output></span>
<input id="pn" type="range" data-field="pn" min="5" max="40" step="1"></div>
<label class="field">Papers from year (0: any)
<input type="number" data-field="py0" min="0" max="2100" step="1"></label>
<label class="field">Papers to year (2100: any)
<input type="number" data-field="py1" min="0" max="2100" step="1"></label>
</div>
<div class="chips-row tag-presets no-print" id="tag-presets" role="group" aria-label="Tag sets"></div>
<p id="pop-summary" class="note"></p>
<figure>
<div class="card">
<div class="table-scroll"><svg id="pop-chart" class="chart heat pop-chart" role="img" aria-label="Popularity of the top items in each selected arXiv tag; the table below gives the same values"></svg></div>
<details><summary>Table: the matrix values and counts</summary><div id="pop-table"></div></details>
</div>
<figcaption id="pop-caption">Popularity by arXiv tag</figcaption>
</figure>
<h3>Top 10 in each tag</h3>
<div id="pop-tags" class="tag-grid"></div>
<h3 id="pop-trend-title">Trend</h3>
<label class="field" for="psel">Item
<input id="psel" type="text" list="pop-names" autocomplete="off" placeholder="Type a concept or result name"></label>
<datalist id="pop-names"></datalist>
<figure>
<div class="card">
<svg id="pop-trend" class="chart pop-trend" viewBox="0 0 640 260" role="img" aria-label="The item's rate per year bin in each selected tag; the table below gives the same values"></svg>
<details><summary>Table: rate per year bin</summary><div id="pop-trend-table"></div></details>
</div>
</figure>
<h3>Where it is most over-represented</h3>
<div id="pop-distinct"></div>
<p id="pop-method" class="note"></p>
</section>

<!-- About -->
<section id="view-about" class="view" aria-labelledby="h-about">
<h2 id="h-about">Sources, coverage, rubric and snapshot</h2>
<div id="about"></div>
</section>

<!-- The selected result page: shown in the catalog, connections and learn views -->
<article id="result" class="card result" aria-label="Selected result"></article>
${SHARED_CHROME_BOTTOM}
</div>`;

export const THEOREM_LEARNER_BODY = `<div class="theorem-app">
${SHARED_CHROME_TOP}
<p id="loading" class="callout" role="status" aria-live="polite">Decoding the theorems and proofs. This takes a few seconds on a slow device.</p>

<nav class="tabs no-print" aria-label="Views">
<button type="button" class="button" data-field="view" value="proof">Proof</button>
<button type="button" class="button" data-field="view" value="graph">Theory graph</button>
<button type="button" class="button" data-field="view" value="tree">Prerequisite tree</button>
<button type="button" class="button" data-field="view" value="concepts">Concepts</button>
<button type="button" class="button" data-field="view" value="find">Find</button>
<button type="button" class="button" data-field="view" value="about">Sources and coverage</button>
</nav>

<!-- The proof surface: the default view -->
<section id="view-proof" class="view" aria-label="Proof">
<div class="row pick-row no-print">
<label class="field grow" for="pick">Theorem
<input id="pick" type="text" list="theorem-names" autocomplete="off" placeholder="Type a theorem name"></label>
<datalist id="theorem-names"></datalist>
</div>
<article id="surface" class="surface" aria-label="Selected proof"></article>
<div class="row walk-row no-print" id="walk-row">
<div class="field grow"><span><label for="walk">Walk through the steps:</label> <output id="walk-value" for="walk"></output></span>
<input id="walk" type="range" min="0" max="7" step="1" value="0" aria-describedby="walk-help"></div>
<p id="walk-help" class="note">Arrow keys move one step; the step and its inputs and outputs light up. 0 shows the whole proof.</p>
</div>
</section>

<!-- The theory graph -->
<section id="view-graph" class="view" aria-labelledby="h-graph">
<h2 id="h-graph">Theory graph</h2>
<p class="note">Concepts, proof mechanisms, proofs and theorems, joined by typed edges. Start at any node: there is no single study order. Select a node to expand its neighbours; the expanded neighbourhood stays in the link.</p>
<div class="row no-print">
<label class="field grow" for="gpick">Focus (a concept, theorem, proof or mechanism)
<input id="gpick" type="text" list="node-names" autocomplete="off" placeholder="Type a name"></label>
<datalist id="node-names"></datalist>
<button type="button" class="button" id="graph-reset">Clear the expanded nodes</button>
</div>
<div id="graph-entry"></div>
<figure id="graph-figure">
<div class="card">
<div class="scroll-box" tabindex="0" role="region" aria-label="Theory graph drawing: scroll for more"><svg id="graph-chart" class="chart graph" role="img" aria-label="The theory graph neighbourhood; the lists below give the same edges as text"></svg></div>
<div id="graph-legend" class="legend"></div>
</div>
<figcaption>The neighbourhood, focus on the left</figcaption>
</figure>
<div id="graph-lists" class="graph-lists"></div>
</section>

<!-- The prerequisite tree -->
<section id="view-tree" class="view" aria-labelledby="h-tree">
<h2 id="h-tree">Prerequisite tree</h2>
<div class="row no-print">
<label class="field grow" for="troot">Root (a theorem or a concept)
<input id="troot" type="text" list="node-names" autocomplete="off" placeholder="Type a name"></label>
<div class="field"><span><label for="tdepth">Depth:</label> <output data-field="tdepth"></output></span>
<input id="tdepth" type="range" data-field="tdepth" min="1" max="6" step="1"></div>
<div class="field"><span class="label">Members</span>
<div class="seg wrap" role="group" aria-label="Tree members">
<button type="button" class="button" data-field="tshow" value="both">Both</button>
<button type="button" class="button" data-field="tshow" value="results">Theorems</button>
<button type="button" class="button" data-field="tshow" value="concepts">Concepts</button>
</div></div>
</div>
<p id="tree-summary" class="note"></p>
<figure>
<div class="card">
<div class="scroll-box" tabindex="0" role="region" aria-label="Prerequisite tree drawing: scroll for more"><svg id="tree-chart" class="chart tree" role="img" aria-label="The prerequisite tree; the outline below gives the same tree as text"></svg></div>
<p class="note">Squares are theorems, circles concepts. A filled mark is known. An item met again is drawn once and referred to with an arrow.</p>
</div>
<figcaption>Root on the left, prerequisites to the right</figcaption>
</figure>
<div class="two">
<div><h3>Outline</h3><div id="tree-outline"></div></div>
<div><h3>A study order</h3><p class="note">Each unknown item after the items it needs. One order among many, not a fixed curriculum.</p><ol id="tree-study" class="study"></ol></div>
</div>
</section>

<!-- Concepts -->
<section id="view-concepts" class="view" aria-labelledby="h-concepts">
<h2 id="h-concepts">Concepts</h2>
<div class="row no-print">
<label class="field grow" for="cpick">Concept
<input id="cpick" type="text" list="concept-names" autocomplete="off" placeholder="Type a concept name"></label>
<datalist id="concept-names"></datalist>
</div>
<article id="concept-page" class="card" aria-label="Selected concept"></article>
</section>

<!-- Find -->
<section id="view-find" class="view" aria-labelledby="h-find">
<h2 id="h-find">Find and Research Atlas browse</h2>
<div class="row no-print" role="group" aria-label="Research Atlas presets">
<span class="label">Atlas presets:</span>
<button type="button" class="button" data-find-preset="frontier">Study frontier</button>
<button type="button" class="button" data-find-preset="reviewed">Reviewed notes (258)</button>
<button type="button" class="button" data-find-preset="pde">PDE, Sobolev &amp; Regularity</button>
<button type="button" class="button" data-find-preset="lodestars">Atlas Lodestars</button>
<button type="button" class="button" data-find-preset="clear">Clear filters</button>
</div>
<div class="row no-print">
<label class="field grow" for="fq">Search names, statements, declarations, modules, areas and concepts
<input id="fq" type="search" autocomplete="off" placeholder="compact, De Giorgi, PDE, IsCompact.exists_isMinOn"></label>
<div class="field"><span class="label">In</span>
<div class="seg wrap" role="group" aria-label="Search in">
<button type="button" class="button" data-field="fkind" value="all">All</button>
<button type="button" class="button" data-field="fkind" value="theorems">Theorems</button>
<button type="button" class="button" data-field="fkind" value="concepts">Concepts</button>
<button type="button" class="button" data-field="fkind" value="declarations">Lean declarations</button>
</div></div>
</div>
<div class="filter-grid no-print">
<label class="field">Area (9) <select id="f-area"></select></label>
<label class="field">Subfield (63) <select id="f-sf"></select></label>
<label class="field">Atlas role
<select data-field="frole">
<option value="any">Any role</option>
<option value="lodestar">Lodestar</option>
<option value="working_hub">Working Hub</option>
<option value="concrete_anchor">Concrete Anchor</option>
<option value="landmark">Destination Landmark</option>
<option value="infrastructure">Background Infrastructure</option>
<option value="archive">Corollary / Archive</option>
</select></label>
<label class="field">Study status
<select data-field="fstudy">
<option value="any">Any status</option>
<option value="reviewed">Reviewed (258 with Q&amp;A notes)</option>
<option value="frontier">Study frontier (unreviewed Part I)</option>
<option value="unreviewed">Unreviewed (Atlas)</option>
</select></label>
<label class="field">Sort by
<select data-field="fsort">
<option value="atlas_rank">Atlas #</option>
<option value="roi">Research ROI</option>
<option value="relevance">Match relevance</option>
<option value="name">Name</option>
</select></label>
</div>
<p id="find-count" class="note" aria-live="polite"></p>
<ol id="find-results" class="find-results"></ol>
<div class="row pager no-print">
<button type="button" class="button" id="find-prev">Previous page</button>
<button type="button" class="button" id="find-next">Next page</button>
</div>
</section>

<!-- Sources and coverage -->
<section id="view-about" class="view" aria-labelledby="h-about">
<h2 id="h-about">Sources, coverage and verification</h2>
<div id="about"></div>
</section>

<details class="card no-print settings" id="settings">
<summary>Settings: score weights and learning depth</summary>
<div class="row">
<label class="field">Score weights
<select data-field="preset"><option value="balanced">Balanced</option><option value="practitioner">Practitioner</option><option value="researcher">Researcher</option></select></label>
<div class="field"><span class="label">Learning depth (for study estimates)</span>
<div class="seg wrap" role="group" aria-label="Learning depth">
<button type="button" class="button" data-field="depth" value="understand">Understand</button>
<button type="button" class="button" data-field="depth" value="apply">Apply</button>
<button type="button" class="button" data-field="depth" value="prove">Prove</button>
</div></div>
</div>
<p id="known-line" class="note"></p>
<div class="actions"><button type="button" class="button" id="reset-known">Clear the items marked known</button></div>
</details>

<div id="reminder" class="reminder" hidden></div>
${SHARED_CHROME_BOTTOM}
</div>`;
