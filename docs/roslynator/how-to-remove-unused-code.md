# How to Remove Unused Code

1) Install [Roslynator.DotNet.Cli](https://www.nuget.org/packages/Roslynator.DotNet.Cli/)

```
dotnet tool install -g roslynator.dotnet.cli
```

2) Run [symbol remove](cli/commands/symbol-remove) command

The command requires Roslynator CLI `2.0.0` or higher.

The following command lists unused types (classes, structs etc.) with internal or private visibility, skipping types marked with the `Obsolete` attribute:

```
roslynator symbol remove PATH_TO_SOLUTION --symbol-kind type --unused --visibility internal private --without-attribute System.ObsoleteAttribute --dry-run
```

Run the command without `--dry-run` to remove the types.

:::caution
Without `--visibility`, the command also removes public types that are not used in the solution.
:::

If you're surfacing an ASP.NET API, you might want to exclude classes marked with the `ApiController` attribute as well:

```
roslynator symbol remove PATH_TO_SOLUTION --symbol-kind type --unused --visibility internal private --without-attribute System.ObsoleteAttribute Microsoft.AspNetCore.Mvc.ApiControllerAttribute --dry-run
```
