# Testing

- [Unit testing of analyzers](/docs/roslynator/analyzers-testing)
- [Unit testing of refactorings](/docs/roslynator/refactorings-testing)
- [Unit testing of compiler diagnostic fixes](/docs/roslynator/compiler-diagnostic-fixes-testing)

## NuGet Packages

- [MSTest-based package](https://www.nuget.org/packages/Roslynator.Testing.CSharp.MSTest)
- [Xunit-based package](https://www.nuget.org/packages/Roslynator.Testing.CSharp.Xunit) (xUnit v2)
- [Xunit v3-based package](https://www.nuget.org/packages/Roslynator.Testing.CSharp.XunitV3) (xUnit v3)

The xUnit v3 package has the same API and namespace (`Roslynator.Testing.CSharp.Xunit`) as the xUnit v2 package. To move a test project to xUnit v3, replace the package reference.

## Unit Testing in Roslynator Repository

- [Unit testing of analyzers](https://github.com/dotnet/roslynator/tree/main/src/Tests/Analyzers.Tests)
- [Unit testing of refactorings](https://github.com/dotnet/roslynator/tree/main/src/Tests/Refactorings.Tests)
- [Unit testing of code fixes](https://github.com/dotnet/roslynator/tree/main/src/Tests/CodeFixes.Tests)

Contributors: see [contributing with agent skills](contributing-with-agent-skills) and [.claude/skills](https://github.com/dotnet/roslynator/tree/main/.claude/skills) in the roslynator repo for in-repo test patterns (`AbstractCSharpDiagnosticVerifier`, etc.) — not only the NuGet packages above.

