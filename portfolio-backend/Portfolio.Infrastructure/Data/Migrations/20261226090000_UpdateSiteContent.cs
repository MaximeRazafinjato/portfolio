using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Portfolio.Infrastructure.Data.Migrations
{
    [DbContext(typeof(PortfolioDbContext))]
    [Migration("20261226090000_UpdateSiteContent")]
    public partial class UpdateSiteContent : Migration
    {
        private static readonly JourneyStep[] PreviousSteps =
        [
            new("Tananarive, Madagascar & Dakar, Sénégal", "Antananarivo, Madagascar & Dakar, Senegal", "Collège et Lycée - Baccalauréat Scientifique", "Middle and High School - Scientific Baccalaureate"),
            new("Île Maurice", "Mauritius", "Supinfo International University - Bachelor of Science", "Supinfo International University - Bachelor of Science"),
            new("Rouen, France", "Rouen, France", "CESI - Master Manager en Architecture et Applications Logicielles", "CESI - Master in Software Architecture and Applications"),
            new("Rouen, France", "Rouen, France", "FTEL - Responsable Assurance Qualité", "FTEL - QA Lead")
        ];

        private static readonly JourneyStep[] CurrentSteps =
        [
            new("Tananarive et Dakar", "Antananarivo and Dakar", "Collège, lycée, bac scientifique", "Middle school, high school, science baccalaureate"),
            new("Île Maurice", "Mauritius", "Bachelor à Supinfo, stages chez Accenture et Unicity", "Bachelor's degree at Supinfo, internships at Accenture and Unicity"),
            new("Rouen, développeur", "Rouen, developer", "Alternance chez FTEL, master au CESI", "Apprenticeship at FTEL, master's degree at CESI"),
            new("Rouen, responsable QA", "Rouen, QA lead", "Stratégie de test de FTEL, bâtie de zéro", "FTEL's test strategy, built from scratch")
        ];

        private static readonly ProjectText[] PreviousProjects =
        [
            new("POC-Keycloak", "Démonstration complète d'une authentification OIDC avec .NET 9, React 19 et Keycloak", "Complete OIDC authentication demo with .NET 9, React 19 and Keycloak"),
            new("POC-SIG", "Plateforme GIS moderne pour visualiser et gérer des données géospatiales", "Modern GIS platform to visualize and manage geospatial data"),
            new("POC Mindmap", "Application web de visualisation de graphes depuis des fichiers Excel", "Web app for graph visualization from Excel files"),
            new("AFKTradeNotification", "App console .NET pour surveiller les logs de Path of Exile et notifier les trades via Discord", ".NET console app to monitor Path of Exile logs and send trade notifications via Discord")
        ];

        private static readonly ProjectText[] CurrentProjects =
        [
            new("POC-Keycloak", "Une connexion sécurisée de bout en bout : identification OIDC, rôles et déconnexion unique.", "Secure sign-in from end to end: OIDC authentication, roles and single logout."),
            new("POC-SIG", "Une carte interactive pour consulter, sélectionner et exporter des données géographiques.", "An interactive map to browse, select and export geographic data."),
            new("POC Mindmap", "Un fichier Excel en entrée, une carte mentale interactive en sortie.", "An Excel file goes in, an interactive mind map comes out."),
            new("AFKTradeNotification", "Un message Discord quand un joueur de Path of Exile propose un échange pendant votre absence.", "A Discord message when a Path of Exile player offers a trade while you are away.")
        ];

        protected override void Up(MigrationBuilder migrationBuilder)
        {
            ReplaceSteps(migrationBuilder, PreviousSteps, CurrentSteps);
            ReplaceProjects(migrationBuilder, PreviousProjects, CurrentProjects);
            ReplaceAccentureEnd(migrationBuilder, "2019-06-30", "2019-03-31");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            ReplaceSteps(migrationBuilder, CurrentSteps, PreviousSteps);
            ReplaceProjects(migrationBuilder, CurrentProjects, PreviousProjects);
            ReplaceAccentureEnd(migrationBuilder, "2019-03-31", "2019-06-30");
        }

        private static void ReplaceSteps(MigrationBuilder migrationBuilder, JourneyStep[] source, JourneyStep[] target)
        {
            foreach (var (previous, current) in source.Zip(target))
            {
                migrationBuilder.Sql(
                    $"""
                    UPDATE [Educations]
                    SET [LocationFr] = {ToSqlText(current.LocationFr)},
                        [LocationEn] = {ToSqlText(current.LocationEn)},
                        [DescriptionFr] = {ToSqlText(current.DescriptionFr)},
                        [DescriptionEn] = {ToSqlText(current.DescriptionEn)}
                    WHERE [LocationFr] = {ToSqlText(previous.LocationFr)}
                      AND [DescriptionFr] = {ToSqlText(previous.DescriptionFr)};
                    """);
            }
        }

        private static void ReplaceProjects(MigrationBuilder migrationBuilder, ProjectText[] source, ProjectText[] target)
        {
            foreach (var (previous, current) in source.Zip(target))
            {
                migrationBuilder.Sql(
                    $"""
                    UPDATE [Projects]
                    SET [DescriptionFr] = {ToSqlText(current.DescriptionFr)},
                        [DescriptionEn] = {ToSqlText(current.DescriptionEn)}
                    WHERE [Name] = {ToSqlText(previous.Name)}
                      AND [DescriptionFr] = {ToSqlText(previous.DescriptionFr)};
                    """);
            }
        }

        private static void ReplaceAccentureEnd(MigrationBuilder migrationBuilder, string previousDate, string currentDate)
        {
            migrationBuilder.Sql(
                $"""
                UPDATE [Experiences]
                SET [PeriodEnd] = '{currentDate}T00:00:00+00:00'
                WHERE [CompanyName] = N'Accenture'
                  AND [PeriodEnd] = '{previousDate}T00:00:00+00:00';
                """);
        }

        private static string ToSqlText(string value) => $"N'{value.Replace("'", "''")}'";

        private sealed record JourneyStep(string LocationFr, string LocationEn, string DescriptionFr, string DescriptionEn);

        private sealed record ProjectText(string Name, string DescriptionFr, string DescriptionEn);
    }
}
