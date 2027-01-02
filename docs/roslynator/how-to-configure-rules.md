# How to Configure Rules

Many Roslynator analyzers are disabled by default because they depend on the code style of a project. Roslynator CLI can choose the rules according to your code and save them to `.editorconfig`.

The commands require Roslynator CLI `2.0.0` or higher.

## Before You Start

1) Install [Roslynator.DotNet.Cli](https://www.nuget.org/packages/Roslynator.DotNet.Cli/)

```
dotnet tool install -g roslynator.dotnet.cli
```

2) Reference analyzers in your projects, for example [Roslynator.Analyzers](https://www.nuget.org/packages/Roslynator.Analyzers) and [Roslynator.Formatting.Analyzers](https://www.nuget.org/packages/Roslynator.Formatting.Analyzers)

3) Restore NuGet packages with `dotnet restore`

4) If you do not have `.editorconfig` yet, create it in the root directory of your code

```
dotnet new editorconfig --empty
```

5) Commit your changes so you can review what the commands change

## Project with an Established Code Style

1) Fix problems in the existing configuration, such as duplicate or removed rules, with [rules audit](cli/commands/rules-audit) command

```
roslynator rules audit PATH_TO_SOLUTION --fix
```

2) Enable rules that your code already complies with, with [rules configure](cli/commands/rules-configure) command

```
roslynator rules configure PATH_TO_SOLUTION
```

Rules that are already configured are not changed. To see the result without changing any file, add `--dry-run`.

If a rule requires an option, the value that prevails in your code is used:

```editorconfig
roslynator_empty_string_style = literal
dotnet_diagnostic.RCS1078.severity = suggestion
```

## Project without a Code Style

1) Enable all rules that can be enabled

```
roslynator rules configure PATH_TO_SOLUTION --mode all
```

2) Review the enabled rules in `.editorconfig` and set the ones you do not want to `none`

```editorconfig
dotnet_diagnostic.RCS1223.severity = none
```

3) Change the code with [fix](cli/commands/fix) command

```
roslynator fix PATH_TO_SOLUTION
```

:::caution
The `fix` command fixes diagnostics of all enabled rules, not only of the ones that were just added. It can also remove unused code. Review the changes before you commit them.
:::

To proceed in smaller steps, use `--max-diagnostics` instead of `--mode all`. It enables only rules that report a limited number of diagnostics in your code.

## Which File Is Changed

The command changes `.editorconfig` that applies to all analyzed files. It does not matter in which directory you run the command. A file that applies only to some of them, for example `tests/.editorconfig`, is not considered.

If there are more such files, use `--config-file` to specify which one should be changed. The file has to exist.

```
roslynator rules configure PATH_TO_SOLUTION --config-file src/.editorconfig
```

## Rules That Were Not Enabled

To see why a rule was not enabled, use `--verbosity detailed`:

```
roslynator rules configure PATH_TO_SOLUTION --dry-run --verbosity detailed
```

Set severity of a rule to `none` if you do not want to use it. The rule will not be offered again.
