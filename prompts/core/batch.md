# Core batch prompt: content generation

Process every active entry in the selected mapping.

For each entry:

1. read only its mapping data and relevant context;
2. select the configured structure;
3. apply the page master prompt;
4. generate one complete entry;
5. validate frontmatter, slug, category and links;
6. record success or the exact failure reason;
7. continue with the next entry.

Produce a report containing active, successful, skipped and failed entries. Never mark an incomplete entry as successful.
