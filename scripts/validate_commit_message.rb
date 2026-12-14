#!/usr/bin/env ruby

require "open3"

VALID_CATEGORIES = %w[
  frw
  wfs
  app
  oth
].freeze

CATEGORY_NAMES = {
  "frw" => "framework-development",
  "wfs" => "workflow-state-change",
  "app" => "application-development",
  "oth" => "other"
}.freeze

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

category_match = subject.match(/\A(frw|wfs|app|oth): (.+)\z/)
unless category_match
  abort <<~ERROR
    Invalid commit message.
    Required subject format:
      category: relevant normal message

    Valid 3-character categories:
      frw (framework-development)
      wfs (workflow-state-change)
      app (application-development)
      oth (other)

    The commit body must contain exactly one paired block:
      <mymd>
      ## Summary
      ...
      ## Next
      ...
      </mymd>
  ERROR
end

open_count = SOURCE.scan("<mymd>").length
close_count = SOURCE.scan("</mymd>").length
unless open_count == 1 && close_count == 1
  abort "Invalid commit message: the commit body must contain exactly one paired <mymd> block"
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
