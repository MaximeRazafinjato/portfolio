using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Portfolio.Infrastructure.Data.Migrations
{
    [DbContext(typeof(PortfolioDbContext))]
    [Migration("20261226120000_AddAiTransitionToJourney")]
    public partial class AddAiTransitionToJourney : Migration
    {
        private static readonly StepDescription PreviousDescription = new(
            "Stratégie de test de FTEL, bâtie de zéro",
            "FTEL's test strategy, built from scratch");

        private static readonly StepDescription CurrentDescription = new(
            "Stratégie de test de FTEL bâtie de zéro, transition vers le code assisté par IA",
            "FTEL's test strategy built from scratch, transition to AI-assisted coding");

        protected override void Up(MigrationBuilder migrationBuilder)
            => ReplaceDescription(migrationBuilder, PreviousDescription, CurrentDescription);

        protected override void Down(MigrationBuilder migrationBuilder)
            => ReplaceDescription(migrationBuilder, CurrentDescription, PreviousDescription);

        private static void ReplaceDescription(MigrationBuilder migrationBuilder, StepDescription previous, StepDescription current)
        {
            migrationBuilder.Sql(
                $"""
                UPDATE [Educations]
                SET [DescriptionFr] = {ToSqlText(current.French)},
                    [DescriptionEn] = {ToSqlText(current.English)}
                WHERE [DescriptionFr] = {ToSqlText(previous.French)};
                """);
        }

        private static string ToSqlText(string value) => $"N'{value.Replace("'", "''")}'";

        private sealed record StepDescription(string French, string English);
    }
}
