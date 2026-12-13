#!/usr/bin/env ruby

require "open3"

VALID_CATEGORIES = %w[
  framework-development
  workflow-state-change
  application-development
  other
].freeze

SOURCE = if ARGV[0] == "--commit" && ARGV[1]
  stdout, status = Open3.capture2("git", "show", "-s", "--format=%B", ARGV[1])
  abort "Unable to read commit #{ARGV[1]}" unless status.success?
  stdout
elsif ARGV[0]
  File.read(ARGV[0])
else
  STDIN.read
end

lines = SOURCE.lines.map(&:rstrip)
subject = lines.first.to_s

category_match = subject.match(/\A(framework-development|workflow-state-change|application-development|other): (.+)\z/)
unless category_match
  abort <<~ERROR
    Invalid commit message.
    Required subject format:
      category: relevant normal message

    Valid categories:
      #{VALID_CATEGORIES.join(" | ")}

    The commit body must use:
      <mymd>
      ## Summary
      ...
      ## Next
      ...
      </mymd>
  ERROR
end

unless SOURCE.include?("<mymd>") && SOURCE.include?("</mymd>")
  abort "Invalid commit message: missing <mymd> or </mymd> tags"
end

mymd_match = SOURCE.match(%r{<mymd>\s*(.*?)\s*</mymd>}m)
unless mymd_match
  abort "Invalid commit message: <mymd> and </mymd> tags must enclose the Markdown body"
end

md = mymd_match[1]
unless md.include?("## Summary") && md.include?("## Next")
  abort "Invalid commit message: Markdown body must contain ## Summary and ## Next sections"
end

puts "Commit message format is valid"
