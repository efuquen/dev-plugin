# Choose a diagram by the reader’s question

Use the repository’s existing format or embedded Mermaid in Markdown.
A short linear action usually needs only prose. When branches, timing or
ownership are hard to follow, choose the smallest useful view.

| Question | View and example |
| --- | --- |
| Where does the user need help? | [Journey or opportunity tree](./product-diagrams.md) |
| What connects to what? | [Architecture and sequence](./architecture-diagrams.md) |
| Which transitions are legal? | [State machine](./behavioral-diagrams.md) |

For dependencies draw prerequisite → dependent and label the convention.
For data relationships use an ER diagram with cardinality. For deployment
group nodes by environment or trust boundary.

1. Title the view with its scope and current or proposed status. Use one
   meaning for each arrow. Label decisions, branches and significant failures.
2. Use short, stable IDs and readable domain labels. Split dense views instead
   of shrinking text. Avoid relying on color. Summarize the takeaway in prose.
3. When writing docs, embed the view beside its explanation in the canonical
   document and link there from related artifacts. Keep chat-only requests
   in chat. Avoid adding diagrams to machine-validated YAML or fixed tables.
4. Trace one success and one relevant failure against code, requirements or
   proposal. Review adjacent views after changes. Use an available local
   renderer or repository check and inspect layout when possible. Disclose
   any rendering gap. Keep private diagrams off external rendering services.
