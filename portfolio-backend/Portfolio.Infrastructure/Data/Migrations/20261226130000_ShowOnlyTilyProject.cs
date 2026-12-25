using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Portfolio.Infrastructure.Data.Migrations
{
    [DbContext(typeof(PortfolioDbContext))]
    [Migration("20261226130000_ShowOnlyTilyProject")]
    public partial class ShowOnlyTilyProject : Migration
    {
        private static readonly ProjectContent[] PreviousProjects =
        [
            new(
                "POC-Keycloak",
                "Une connexion sécurisée de bout en bout : identification OIDC, rôles et déconnexion unique.",
                "Secure sign-in from end to end: OIDC authentication, roles and single logout.",
                ".NET 9,React 19,TypeScript,Keycloak,Docker,SQL Server",
                "https://github.com/MaximeRazafinjato/POC-Keycloak",
                "[\"Login OIDC via Authorization Code avec PKCE\",\"Validation cryptographique des tokens JWT via JWKS\",\"Autorisations par rôles (admin/user)\",\"Single Logout avec purge de session\"]",
                "[\"OIDC Login via Authorization Code with PKCE\",\"Cryptographic JWT token validation via JWKS\",\"Role-based authorization (admin/user)\",\"Single Logout with session purge\"]",
                null,
                0),
            new(
                "POC-SIG",
                "Une carte interactive pour consulter, sélectionner et exporter des données géographiques.",
                "An interactive map to browse, select and export geographic data.",
                "React 18,TypeScript,Leaflet,.NET 9,SQL Server,Docker",
                "https://github.com/MaximeRazafinjato/POC-SIG",
                "[\"Export GeoJSON/CSV\",\"Sélection spatiale multi-couches\",\"Mode sombre/clair avec glassmorphism\"]",
                "[\"GeoJSON/CSV export\",\"Multi-layer spatial selection\",\"Dark/light mode with glassmorphism\"]",
                null,
                1),
            new(
                "POC Mindmap",
                "Un fichier Excel en entrée, une carte mentale interactive en sortie.",
                "An Excel file goes in, an interactive mind map comes out.",
                "React,TypeScript,Vite,Tailwind CSS",
                "https://github.com/MaximeRazafinjato/poc-mindmap",
                "[\"Conversion de données tabulaires en mindmap\",\"Représentations graphiques interactives\"]",
                "[\"Tabular data to mindmap conversion\",\"Interactive graph representations\"]",
                null,
                2),
            new(
                "AFKTradeNotification",
                "Un message Discord quand un joueur de Path of Exile propose un échange pendant votre absence.",
                "A Discord message when a Path of Exile player offers a trade while you are away.",
                ".NET 8,Discord API,Regex",
                "https://github.com/MaximeRazafinjato/AFKTradeNotification",
                "[\"Surveillance des logs en temps réel\",\"Notifications Discord automatiques pour les joueurs AFK\"]",
                "[\"Real-time log monitoring\",\"Automatic Discord notifications for AFK players\"]",
                null,
                3)
        ];

        private static readonly ProjectContent[] CurrentProjects =
        [
            new(
                "Tily",
                "Un terminal Windows pour suivre plusieurs agents Claude Code à la fois, avec vue Git, worktrees et navigateur intégré.",
                "A Windows terminal to keep track of several Claude Code agents at once, with a Git view, worktrees and a built-in browser.",
                ".NET 10,WinUI 3,React 19,TypeScript,Tailwind CSS",
                "https://github.com/MaximeRazafinjato/tily",
                "[\"Workspaces, onglets et terminaux côte à côte\",\"Suivi des agents Claude Code et notifications\",\"Vue Git, pull requests et worktrees\",\"Navigateur intégré, pilotable par Claude Code\"]",
                "[\"Workspaces, tabs and split terminals\",\"Claude Code agent tracking and notifications\",\"Git view, pull requests and worktrees\",\"Built-in browser that Claude Code can drive\"]",
                "/images/tily.webp",
                0)
        ];

        protected override void Up(MigrationBuilder migrationBuilder)
            => ReplaceProjects(migrationBuilder, PreviousProjects, CurrentProjects);

        protected override void Down(MigrationBuilder migrationBuilder)
            => ReplaceProjects(migrationBuilder, CurrentProjects, PreviousProjects);

        private static void ReplaceProjects(MigrationBuilder migrationBuilder, ProjectContent[] removed, ProjectContent[] added)
        {
            foreach (var project in removed)
            {
                migrationBuilder.Sql($"DELETE FROM [Projects] WHERE [Name] = {ToSqlText(project.Name)};");
            }

            foreach (var project in added)
            {
                migrationBuilder.Sql(
                    $"""
                    INSERT INTO [Projects]
                        ([Id], [Name], [DescriptionFr], [DescriptionEn], [Technologies], [GithubUrl], [ImageUrl], [FeaturesFr], [FeaturesEn], [DisplayOrder], [CreatedAt])
                    SELECT NEWID(), {ToSqlText(project.Name)}, {ToSqlText(project.DescriptionFr)}, {ToSqlText(project.DescriptionEn)},
                        {ToSqlText(project.Technologies)}, {ToSqlText(project.GithubUrl)}, {ToSqlText(project.ImageUrl)},
                        {ToSqlText(project.FeaturesFr)}, {ToSqlText(project.FeaturesEn)}, {project.DisplayOrder}, SYSDATETIMEOFFSET()
                    WHERE NOT EXISTS (SELECT 1 FROM [Projects] WHERE [Name] = {ToSqlText(project.Name)});
                    """);
            }
        }

        private static string ToSqlText(string value) => value is null ? "NULL" : $"N'{value.Replace("'", "''")}'";

        private sealed record ProjectContent(
            string Name,
            string DescriptionFr,
            string DescriptionEn,
            string Technologies,
            string GithubUrl,
            string FeaturesFr,
            string FeaturesEn,
            string ImageUrl,
            int DisplayOrder);
    }
}
