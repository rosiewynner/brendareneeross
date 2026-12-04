
import csv
import os
import re
import sys

def csv_to_markdown(csv_path):
    output_dir = os.path.dirname(os.path.abspath(csv_path))

    with open(csv_path, mode="r", encoding="utf-8-sig", newline="") as csv_file:
        reader = csv.DictReader(csv_file)

        for row in reader:
            project_name = row.get("Project Name", "").strip()

            if not project_name:
                print("Skipping row with no Project Name")
                continue

            # Create filename and slug
            slug = re.sub(r'\s+', '-', project_name).lower()
            filename = f"{slug}.md"
            output_path = os.path.join(output_dir, filename)

            def stripQuotes(n):
                return n.strip()
    
            # Get frontmatter values
            tags = row.get("Tags", "").replace('"', '')
            date = row.get("date", "").strip()
            prose = row.get("Prose", "").strip()
            image = row.get("Main Project Image", "").strip()

            # Build Markdown content
            content = f'''---
title: {project_name}
slug: {slug}
tags: {tags}
date: {date}
image: {image}
---

{prose}
'''

            # Write Markdown file
            with open(output_path, mode="w", encoding="utf-8") as md_file:
                md_file.write(content)

            print(f"Created: {filename}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python csv_to_markdown.py <csv_file>")
        sys.exit(1)

    csv_to_markdown(sys.argv[1])
