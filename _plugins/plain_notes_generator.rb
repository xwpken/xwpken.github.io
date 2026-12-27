# frozen_string_literal: true

require "json"
require "pathname"
require "digest"
require "fileutils"
require "cgi"
require "yaml"
require "jekyll-jupyter-notebook"

module Jekyll
  module PlainNotes
    SOURCE_DIRECTORY = "_notes"
    OUTPUT_ROOT = "notes"
    MARKDOWN_EXTENSIONS = [".md", ".markdown"].freeze
    NOTEBOOK_EXTENSION = ".ipynb"
    SECTION_ORDER = {
      "continuum" => 5,
      "fem" => 10,
      "ai" => 20,
      "bayes" => 30,
      "misc" => 40,
    }.freeze

    module_function

    def strip_front_matter(content)
      content.sub(/\A---\s*\r?\n.*?\r?\n---\s*\r?\n/m, "")
    end

    def front_matter(content)
      match = content.match(/\A---\s*\r?\n(.*?)\r?\n---\s*\r?\n/m)
      return {} unless match

      YAML.safe_load(match[1], aliases: false) || {}
    rescue Psych::Exception
      {}
    end

    def normalize_markdown(content)
      normalized = content.gsub("$$\\quad", "$ $\\quad")
                          .gsub("\\quad$$", "\\quad$ $")

      normalized = normalized.gsub(%r{<blockquote>\s*(.*?)\s*</blockquote>}im) do
        quoted_lines = Regexp.last_match(1).strip.lines.map { |line| "> #{line.strip}" }
        "\n\n#{quoted_lines.join("\n")}\n\n"
      end

      normalized = normalized.gsub(
        %r~<figure\s+markdown=["']span["']>\s*!\[(.*?)\]\(([^)]+)\)(?:\{[^}]*\})?\s*<figcaption>(.*?)</figcaption>\s*</figure>~im
      ) do
        alt = Regexp.last_match(1)
        source = Regexp.last_match(2)
        caption = Regexp.last_match(3).strip
        %(<figure class="note-figure"><img src="#{source}" alt="#{alt}"><figcaption>#{caption}</figcaption></figure>)
      end

      normalized = separate_blockquotes(normalized)
      protect_inline_math(normalized)
    end

    def separate_blockquotes(content)
      lines = content.lines
      output = []
      in_fenced_code = false

      lines.each_with_index do |line, index|
        stripped = line.lstrip
        in_fenced_code = !in_fenced_code if stripped.start_with?("```", "~~~")
        output << line

        next if in_fenced_code
        next unless stripped.start_with?(">")

        next_line = lines[index + 1]
        next unless next_line

        next_stripped = next_line.lstrip
        next if next_stripped.empty? || next_stripped.start_with?(">")

        output << "\n"
      end

      output.join
    end

    def protect_inline_math(content)
      protected_fragments = []
      protected = content.gsub(/\x60\x60\x60.*?\x60\x60\x60/m) do |fragment|
        token = "PLAINNOTESPROTECTED#{protected_fragments.length}TOKEN"
        protected_fragments << fragment
        token
      end
      protected = protected.gsub(/\x60[^\x60\n]+\x60/) do |fragment|
        token = "PLAINNOTESPROTECTED#{protected_fragments.length}TOKEN"
        protected_fragments << fragment
        token
      end

      protected.gsub!(/(?<!\\)(?<!\$)\$(?!\$)(.*?)(?<!\\)\$(?!\$)/m) do
        math = CGI.escapeHTML(Regexp.last_match(1))
                  .gsub("\\", "&#92;")
                  .gsub("_", "&#95;")
                  .gsub("*", "&#42;")
                  .gsub("|", "&#124;")
        %(<span class="arithmatex">$#{math}$</span>)
      end

      protected_fragments.each_with_index do |fragment, index|
        protected.sub!("PLAINNOTESPROTECTED#{index}TOKEN", fragment)
      end
      protected
    end

    def title_from_markdown(content, fallback)
      heading = content.each_line.find { |line| line.match?(/^#\s+\S/) }
      return heading.sub(/^#\s+/, "").strip if heading

      html_heading = content.match(%r{<h1[^>]*>(.*?)</h1>}im)
      return html_heading[1].gsub(%r{<[^>]+>}, "").strip if html_heading

      secondary_heading = content.each_line.find { |line| line.match?(/^##\s+\S/) }
      return secondary_heading.sub(/^##\s+/, "").strip if secondary_heading

      humanize(fallback)
    end

    def title_from_notebook(content, fallback)
      notebook = JSON.parse(content)
      markdown = notebook.fetch("cells", []).filter_map do |cell|
        next unless cell["cell_type"] == "markdown"

        source = cell["source"]
        source.is_a?(Array) ? source.join : source.to_s
      end.join("\n")
      title_from_markdown(markdown, fallback)
    rescue JSON::ParserError
      humanize(fallback)
    end

    def description_from_markdown(content)
      content.each_line do |line|
        candidate = line.strip
        next if candidate.empty?
        next if candidate.start_with?("#", "<", "[", "- ", "* ", ">", "```")

        return candidate.gsub(%r{<[^>]+>}, "").strip
      end

      "Technical notes by Weipeng Xu."
    end

    def group_title_from_markdown(content, fallback)
      group_title = content.match(%r{<p\s+class=["']book-overview__title["']>(.*?)</p>}im)
      return group_title[1].gsub(%r{<[^>]+>}, "").strip if group_title

      fallback
    end

    def humanize(value)
      value.tr("_-", " ").split.map(&:capitalize).join(" ")
    end

    def navigation_title(relative_path, title)
      basename = File.basename(relative_path, File.extname(relative_path))
      return "Overview" if basename == "index"

      match = basename.match(/\AFish_FEM_(\d+)\z/i)
      return "Chapter #{match[1].to_i + 1}" if match

      match = basename.match(/\ANLFEM_KIM_(.+)\z/i)
      return "Section #{match[1]}" if match

      match = basename.match(/\Apyode_ch(\d+)\z/i)
      return "Chapter #{match[1]}" if match

      return "Appendix" if basename.casecmp("pyode_appendix").zero?

      title
    end

    def section_title(section)
      {
        "ai" => "Artificial Intelligence",
        "bayes" => "Bayesian Inference",
        "continuum" => "Continuum Mechanics",
        "fem" => "Finite Element Method",
        "misc" => "Miscellaneous",
      }.fetch(section, humanize(section))
    end

    def path_metadata(relative_path)
      extension = File.extname(relative_path)
      relative_stem = relative_path.delete_suffix(extension)
      basename = File.basename(relative_stem)
      directory = File.dirname(relative_stem)
      index_page = basename == "index"
      public_path = index_page ? directory : relative_stem
      public_path = "" if public_path == "."
      url = "/#{[OUTPUT_ROOT, public_path].reject(&:empty?).join('/')}/"
      order = index_page ? -1 : order_from_basename(basename)
      depth = public_path.empty? ? 0 : public_path.split(File::SEPARATOR).length

      {
        extension: extension,
        basename: basename,
        directory: directory,
        index_page: index_page,
        url: url.gsub(%r{/+}, "/"),
        output_directory: url.sub(%r{\A/}, "").sub(%r{/\z}, ""),
        section: relative_path.split(File::SEPARATOR).first,
        order: order,
        depth: depth,
      }
    end

    def order_from_basename(basename)
      match = basename.match(/\A(\d+)[-_.]/)
      return match[1].to_i if match

      match = basename.match(/\AFish_FEM_(\d+)\z/i)
      return match[1].to_i if match

      match = basename.match(/\ANLFEM_KIM_(\d+)(?:\.(\d+))?/i)
      return (match[1].to_i * 100) + (match[2] || 0).to_i if match

      match = basename.match(/\Apyode_ch(\d+)\z/i)
      return match[1].to_i if match
      return 99_999 if basename.casecmp("pyode_appendix").zero?

      10_000
    end

    def public_url(relative_path)
      path_metadata(relative_path)[:url]
    end

    def output_relative_path(source_path, relative_path)
      return relative_path unless File.extname(relative_path).casecmp(NOTEBOOK_EXTENSION).zero?
      return relative_path unless File.exist?(source_path.sub(/\.ipynb\z/i, ".md"))

      relative_path.sub(/\.ipynb\z/i, "-notebook.ipynb")
    end

    def cached_notebook_html(site, notebook)
      cache_directory = File.join(site.source, site.config.fetch("cache_dir", ".jekyll-cache"), "plain-notes")
      FileUtils.mkdir_p(cache_directory)
      cache_key = Digest::SHA256.hexdigest("notebook-v1\0#{notebook}")
      cache_path = File.join(cache_directory, "#{cache_key}.html")
      return File.read(cache_path, encoding: "UTF-8") if File.exist?(cache_path)

      converter = site.find_converter_instance(JekyllJupyterNotebook::Converter)
      converted = converter.convert(notebook)
      File.write(cache_path, converted, mode: "w", encoding: "UTF-8")
      converted
    end

    def rewrite_relative_links(markdown, relative_path, notes_root)
      source_directory = File.dirname(relative_path)

      rewritten_markdown = markdown.gsub(/(!?\[[^\]]*\]\()([^\s)]+)([^)]*)(\))/) do
        prefix = Regexp.last_match(1)
        target = Regexp.last_match(2)
        trailing = Regexp.last_match(3)
        suffix = Regexp.last_match(4)

        "#{prefix}#{rewrite_target(target, source_directory, notes_root)}#{trailing}#{suffix}"
      end

      rewritten_markdown.gsub(/((?:src|href)=["'])([^"']+)(["'])/i) do
        prefix = Regexp.last_match(1)
        target = Regexp.last_match(2)
        suffix = Regexp.last_match(3)
        "#{prefix}#{rewrite_target(target, source_directory, notes_root)}#{suffix}"
      end
    end

    def rewrite_target(target, source_directory, notes_root)
      return target if target.match?(%r{\A(?:[a-z][a-z0-9+.-]*:|/|#)}i)

      path, fragment = target.split("#", 2)
      resolved = Pathname.new(File.join(source_directory, path)).cleanpath.to_s
      extension = File.extname(path).downcase

      rewritten = if MARKDOWN_EXTENSIONS.include?(extension) || extension == NOTEBOOK_EXTENSION
                    resolved_source = File.join(notes_root, resolved)
                    public_url(output_relative_path(resolved_source, resolved))
                  elsif path.end_with?("/") || extension.empty?
                    "/#{[OUTPUT_ROOT, resolved].reject(&:empty?).join('/')}/".gsub(%r{/+}, "/")
                  else
                    "/#{[OUTPUT_ROOT, resolved].join('/')}".gsub(%r{/+}, "/")
                  end

      fragment ? "#{rewritten}##{fragment}" : rewritten
    end

    def page_data(relative_path, title, description)
      metadata = path_metadata(relative_path)
      {
        "layout" => metadata[:index_page] ? "note_index" : "note",
        "title" => title,
        "description" => description,
        "permalink" => metadata[:url],
        "note_generated" => true,
        "note_section" => metadata[:section],
        "note_section_title" => section_title(metadata[:section]),
        "note_directory" => metadata[:directory],
        "note_is_index" => metadata[:index_page],
        "note_order" => metadata[:order],
        "note_sort_key" => format("%05d-%s", metadata[:order], relative_path.downcase),
        "note_depth" => metadata[:depth],
        "note_section_order" => SECTION_ORDER.fetch(metadata[:section], 10_000),
        "note_nav_title" => navigation_title(relative_path, title),
        "render_with_liquid" => false,
        "nav_title" => relative_path == "index.md" ? "notes" : title,
        "nav" => relative_path == "index.md",
        "nav_order" => 4,
      }
    end
  end

  class PlainNotePage < PageWithoutAFile
    def initialize(site, notes_root, source_path, relative_path)
      metadata = PlainNotes.path_metadata(relative_path)
      super(site, site.source, metadata[:output_directory], "index.md")

      raw = File.read(source_path, encoding: "UTF-8")
      front_matter = PlainNotes.front_matter(raw)
      markdown = PlainNotes.strip_front_matter(raw)
      markdown = PlainNotes.normalize_markdown(markdown)
      self.content = PlainNotes.rewrite_relative_links(markdown, relative_path, notes_root)
      title = PlainNotes.title_from_markdown(markdown, metadata[:basename])
      description = front_matter["description"].to_s.strip
      description = PlainNotes.description_from_markdown(markdown) if description.empty?
      self.data = PlainNotes.page_data(
        relative_path,
        title,
        description
      )
      self.data["note_group_title"] = PlainNotes.group_title_from_markdown(markdown, self.data["title"])
      self.data["note_toc"] = true unless metadata[:index_page]
    end
  end

  class PlainNotebookPage < PageWithoutAFile
    attr_reader :frame_page

    def initialize(site, source_path, relative_path)
      output_relative_path = PlainNotes.output_relative_path(source_path, relative_path)

      metadata = PlainNotes.path_metadata(output_relative_path)
      super(site, site.source, metadata[:output_directory], "index.html")

      notebook = File.read(source_path, encoding: "UTF-8")
      frame_url = "#{metadata[:url]}notebook.ipynb.html"
      self.content = <<~HTML
        <div class="jupyter-notebook" style="position: relative; width: 100%; margin: 0 auto;">
          <div class="jupyter-notebook-iframe-container">
            <iframe
              src="#{frame_url}"
              style="position: absolute; top: 0; left: 0; border-style: none;"
              width="100%"
              height="100%"
              title="#{PlainNotes.title_from_notebook(notebook, metadata[:basename])}"
              onload="this.contentWindow.scrollTo(0, 0); this.parentElement.style.paddingBottom = (this.contentWindow.document.documentElement.scrollHeight + 10) + 'px'">
            </iframe>
          </div>
        </div>
      HTML
      self.data = PlainNotes.page_data(
        output_relative_path,
        PlainNotes.title_from_notebook(notebook, metadata[:basename]),
        "Jupyter notebook by Weipeng Xu."
      )
      self.data["layout"] = "note"
      self.data["note_source_path"] = relative_path
      self.data["note_notebook"] = true
      self.data["note_group_title"] = self.data["title"]

      notebook_html = PlainNotes.cached_notebook_html(site, notebook)
      @frame_page = PlainNotebookFrame.new(site, metadata[:output_directory], frame_url, notebook_html)
    end
  end

  class PlainNotebookFrame < PageWithoutAFile
    def initialize(site, output_directory, frame_url, notebook_html)
      super(site, site.source, output_directory, "notebook.ipynb.html")
      self.content = notebook_html
      self.data["layout"] = nil
      self.data["permalink"] = frame_url
      self.data["render_with_liquid"] = false
      self.data["sitemap"] = false
    end
  end

  class PlainNoteAsset < StaticFile
    def initialize(site, source_path, relative_path)
      @source_path = source_path
      destination_directory = File.join(PlainNotes::OUTPUT_ROOT, File.dirname(relative_path))
      super(site, site.source, destination_directory, File.basename(relative_path))
    end

    def path
      @source_path
    end
  end

  class PlainNotesGenerator < Generator
    safe true
    priority :low

    def generate(site)
      notes_root = File.join(site.source, PlainNotes::SOURCE_DIRECTORY)
      return unless Dir.exist?(notes_root)

      generated_pages = []
      hidden_sections = Array(site.config.dig("plain_notes", "hidden_sections"))

      Dir.glob(File.join(notes_root, "**", "*")).sort.each do |source_path|
        next unless File.file?(source_path)
        next if File.basename(source_path).start_with?(".")

        relative_path = source_path.delete_prefix("#{notes_root}/")
        next if hidden_sections.include?(relative_path.split(File::SEPARATOR).first)

        extension = File.extname(source_path).downcase

        page = if PlainNotes::MARKDOWN_EXTENSIONS.include?(extension)
                 PlainNotePage.new(site, notes_root, source_path, relative_path)
               elsif extension == PlainNotes::NOTEBOOK_EXTENSION
                 notebook_page = PlainNotebookPage.new(site, source_path, relative_path)
                 site.pages << notebook_page.frame_page
                 notebook_page
               else
                 site.static_files << PlainNoteAsset.new(site, source_path, relative_path)
                 next
               end

        generated_pages << page
        site.pages << page
      end

      add_sibling_navigation(generated_pages)
      add_breadcrumbs(generated_pages)
    end

    private

    def add_sibling_navigation(pages)
      pages.reject { |page| page.data["note_is_index"] }
           .group_by { |page| page.data["note_directory"] }
           .each_value do |siblings|
        ordered = siblings.sort_by { |page| page.data["note_sort_key"] }
        ordered.each_with_index do |page, index|
          previous_page = ordered[index - 1] if index.positive?
          next_page = ordered[index + 1]
          page.data["previous_note"] = link_data(previous_page) if previous_page
          page.data["next_note"] = link_data(next_page) if next_page
        end
      end
    end

    def link_data(page)
      { "title" => page.data["note_nav_title"], "url" => page.url }
    end

    def add_breadcrumbs(pages)
      index_pages = pages.select { |page| page.data["note_is_index"] }
                         .to_h { |page| [page.data["note_directory"], page] }

      pages.each do |page|
        breadcrumbs = [{ "title" => "notes", "url" => "/notes/" }]
        next page.data["note_breadcrumbs"] = breadcrumbs if page.url == "/notes/"

        directory = page.data["note_directory"]
        segments = directory == "." ? [] : directory.split(File::SEPARATOR)

        segments.each_index do |index|
          current_directory = segments.first(index + 1).join(File::SEPARATOR)
          index_page = index_pages[current_directory]
          title = if index_page
                    index_page.data["note_group_title"]
                  elsif index.zero?
                    PlainNotes.section_title(segments[index])
                  else
                    PlainNotes.humanize(segments[index])
                  end
          current = page.data["note_is_index"] && current_directory == directory
          breadcrumbs << { "title" => title, "url" => current ? nil : "/notes/#{current_directory}/" }
        end

        unless page.data["note_is_index"]
          breadcrumbs << { "title" => page.data["note_nav_title"], "url" => nil }
        end
        page.data["note_breadcrumbs"] = breadcrumbs
      end
    end
  end
end
