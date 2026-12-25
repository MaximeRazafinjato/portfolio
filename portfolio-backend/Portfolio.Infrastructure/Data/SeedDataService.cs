using Microsoft.EntityFrameworkCore;
using Portfolio.Core.Career;
using Portfolio.Core.Portfolio;
using Portfolio.Core.Profile;

namespace Portfolio.Infrastructure.Data;

public class SeedDataService(PortfolioDbContext context)
{
    public async Task SeedAllAsync(CancellationToken cancellationToken = default)
    {
        await SeedPersonalInfoAsync(cancellationToken);
        await SeedSocialLinksAsync(cancellationToken);
        await SeedLanguagesAsync(cancellationToken);
        await SeedEducationAsync(cancellationToken);
        await SeedExperiencesAsync(cancellationToken);
        await SeedSkillCategoriesAndSkillsAsync(cancellationToken);
        await SeedSoftSkillsAsync(cancellationToken);
        await SeedProjectsAsync(cancellationToken);

        await context.SaveChangesAsync(cancellationToken);
    }

    private async Task SeedPersonalInfoAsync(CancellationToken cancellationToken)
    {
        if (await context.PersonalInfos.AnyAsync(cancellationToken))
            return;

        context.PersonalInfos.Add(new PersonalInfo
        {
            Id = Guid.NewGuid(),
            Name = "Maxime Razafinjato",
            TitleFr = "Responsable QA & Développeur Full-Stack",
            TitleEn = "QA Lead & Full-Stack Developer",
            Email = "maximerazafinjato@gmail.com",
            Phone = "+33 7 61 38 40 72",
            City = "Rouen",
            CountryFr = "France",
            CountryEn = "France"
        });
    }

    private async Task SeedSocialLinksAsync(CancellationToken cancellationToken)
    {
        if (await context.SocialLinks.AnyAsync(cancellationToken))
            return;

        context.SocialLinks.AddRange(
            new SocialLink
            {
                Id = Guid.NewGuid(),
                Platform = "LinkedIn",
                Url = "https://www.linkedin.com/in/maxime-razafinjato",
                DisplayOrder = 0
            },
            new SocialLink
            {
                Id = Guid.NewGuid(),
                Platform = "GitHub",
                Url = "https://github.com/MaximeRazafinjato",
                DisplayOrder = 1
            }
        );
    }

    private async Task SeedLanguagesAsync(CancellationToken cancellationToken)
    {
        if (await context.Languages.AnyAsync(cancellationToken))
            return;

        context.Languages.AddRange(
            new Language { Id = Guid.NewGuid(), NameFr = "Français", NameEn = "French", Level = LanguageLevel.Native, DisplayOrder = 0 },
            new Language { Id = Guid.NewGuid(), NameFr = "Anglais", NameEn = "English", Level = LanguageLevel.Fluent, DisplayOrder = 1 },
            new Language { Id = Guid.NewGuid(), NameFr = "Allemand", NameEn = "German", Level = LanguageLevel.Intermediate, DisplayOrder = 2 },
            new Language { Id = Guid.NewGuid(), NameFr = "Malgache", NameEn = "Malagasy", Level = LanguageLevel.Basic, DisplayOrder = 3 }
        );
    }

    private async Task SeedEducationAsync(CancellationToken cancellationToken)
    {
        if (await context.Educations.AnyAsync(cancellationToken))
            return;

        context.Educations.AddRange(
            new Education
            {
                Id = Guid.NewGuid(),
                PeriodStart = new DateTimeOffset(2011, 9, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = new DateTimeOffset(2017, 6, 30, 0, 0, 0, TimeSpan.Zero),
                LocationFr = "Tananarive et Dakar",
                LocationEn = "Antananarivo and Dakar",
                DescriptionFr = "Collège, lycée, bac scientifique",
                DescriptionEn = "Middle school, high school, science baccalaureate",
                FlagEmoji = "🇲🇬",
                DisplayOrder = 0
            },
            new Education
            {
                Id = Guid.NewGuid(),
                PeriodStart = new DateTimeOffset(2017, 9, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = new DateTimeOffset(2020, 6, 30, 0, 0, 0, TimeSpan.Zero),
                LocationFr = "Île Maurice",
                LocationEn = "Mauritius",
                DescriptionFr = "Bachelor à Supinfo, stages chez Accenture et Unicity",
                DescriptionEn = "Bachelor's degree at Supinfo, internships at Accenture and Unicity",
                FlagEmoji = "🇲🇺",
                DisplayOrder = 1
            },
            new Education
            {
                Id = Guid.NewGuid(),
                PeriodStart = new DateTimeOffset(2021, 9, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = new DateTimeOffset(2023, 6, 30, 0, 0, 0, TimeSpan.Zero),
                LocationFr = "Rouen, développeur",
                LocationEn = "Rouen, developer",
                DescriptionFr = "Alternance chez FTEL, master au CESI",
                DescriptionEn = "Apprenticeship at FTEL, master's degree at CESI",
                FlagEmoji = "🇫🇷",
                DisplayOrder = 2
            },
            new Education
            {
                Id = Guid.NewGuid(),
                PeriodStart = new DateTimeOffset(2023, 9, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = null,
                LocationFr = "Rouen, responsable QA",
                LocationEn = "Rouen, QA lead",
                DescriptionFr = "Stratégie de test de FTEL bâtie de zéro, transition vers le code assisté par IA",
                DescriptionEn = "FTEL's test strategy built from scratch, transition to AI-assisted coding",
                FlagEmoji = "🇫🇷",
                DisplayOrder = 3
            }
        );
    }

    private async Task SeedExperiencesAsync(CancellationToken cancellationToken)
    {
        if (await context.Experiences.AnyAsync(cancellationToken))
            return;

        context.Experiences.AddRange(
            new Experience
            {
                Id = Guid.NewGuid(),
                CompanyName = "FTEL",
                PositionFr = "Responsable Assurance Qualité",
                PositionEn = "QA Lead",
                PeriodStart = new DateTimeOffset(2023, 9, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = null,
                IsCurrent = true,
                LocationFr = "Rouen, France",
                LocationEn = "Rouen, France",
                Technologies = "Selenium,Playwright,xUnit,Locust,GitLab CI,Docker",
                ResponsibilitiesFr = "[\"Établissement d'une stratégie de test complète de zéro\",\"Écriture de tests unitaires, d'intégration et end-to-end\",\"Automatisation des tests dans GitLab CI sous Docker\",\"Formation des équipes dev aux bonnes pratiques QA\",\"Documentation : Plan d'Assurance Qualité, Cahier de recette\",\"Gestion de projet interne et TMA\"]",
                ResponsibilitiesEn = "[\"Building a complete test strategy from scratch\",\"Writing unit, integration and end-to-end tests\",\"Test automation in GitLab CI with Docker\",\"Training dev teams on QA best practices\",\"Documentation: Quality Assurance Plan, Test books\",\"Internal project management and maintenance\"]",
                DisplayOrder = 0
            },
            new Experience
            {
                Id = Guid.NewGuid(),
                CompanyName = "FTEL",
                PositionFr = "Développeur Web - Alternant",
                PositionEn = "Web Developer - Apprentice",
                PeriodStart = new DateTimeOffset(2021, 9, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = new DateTimeOffset(2023, 8, 31, 0, 0, 0, TimeSpan.Zero),
                IsCurrent = false,
                LocationFr = "Rouen, France",
                LocationEn = "Rouen, France",
                Technologies = ".NET,React,SQL Server,Git",
                ResponsibilitiesFr = "[\"Analyse et conception de solutions techniques\",\"Évolution, suivi et maintien des applications existantes\",\"Conduite de réunions avec des clients\"]",
                ResponsibilitiesEn = "[\"Analysis and design of technical solutions\",\"Evolution, monitoring and maintenance of existing applications\",\"Leading client meetings\"]",
                DisplayOrder = 1
            },
            new Experience
            {
                Id = Guid.NewGuid(),
                CompanyName = "Unicity",
                PositionFr = "Analyste Web - Stagiaire",
                PositionEn = "Web Analyst - Intern",
                PeriodStart = new DateTimeOffset(2020, 1, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = new DateTimeOffset(2020, 6, 30, 0, 0, 0, TimeSpan.Zero),
                IsCurrent = false,
                LocationFr = "Île Maurice",
                LocationEn = "Mauritius",
                Technologies = ".NET,Azure DevOps,SOA",
                ResponsibilitiesFr = "[\"Réalisation d'un site de covoiturage (architecture SOA)\",\"Utilisation d'Azure DevOps\",\"Développement d'API REST en .NET\"]",
                ResponsibilitiesEn = "[\"Development of a carpooling website (SOA architecture)\",\"Using Azure DevOps\",\"REST API development in .NET\"]",
                DisplayOrder = 2
            },
            new Experience
            {
                Id = Guid.NewGuid(),
                CompanyName = "Accenture",
                PositionFr = "Développeur .NET - Stagiaire",
                PositionEn = ".NET Developer - Intern",
                PeriodStart = new DateTimeOffset(2019, 1, 1, 0, 0, 0, TimeSpan.Zero),
                PeriodEnd = new DateTimeOffset(2019, 3, 31, 0, 0, 0, TimeSpan.Zero),
                IsCurrent = false,
                LocationFr = "Île Maurice",
                LocationEn = "Mauritius",
                Technologies = "Azure Bot Service,LUIS.ai,Node.js,HTML,CSS",
                ResponsibilitiesFr = "[\"Réalisation d'un chatbot avec Azure Bot Service et LUIS.ai\",\"Site interne générant des CV basés sur le modèle de l'entreprise\"]",
                ResponsibilitiesEn = "[\"Development of a chatbot with Azure Bot Service and LUIS.ai\",\"Internal website generating CVs based on company template\"]",
                DisplayOrder = 3
            }
        );
    }

    private async Task SeedSkillCategoriesAndSkillsAsync(CancellationToken cancellationToken)
    {
        if (await context.SkillCategories.AnyAsync(cancellationToken))
            return;

        var categories = new List<(string NameFr, string NameEn, string[] Skills)>
        {
            ("Développement", "Development", [".NET", "C#", "ASP.NET", "React", "TypeScript", "JavaScript", "SQL", "Git"]),
            ("Tests", "Testing", ["Selenium", "Playwright", "xUnit", "Locust", "Tests manuels"]),
            ("DevOps", "DevOps", ["GitLab CI", "Docker", "Azure DevOps"]),
            ("Cloud & IA", "Cloud & AI", ["Azure OpenAI", "Azure AI Foundry", "RAG"]),
            ("Gestion de projet", "Project Management", ["JIRA", "Agile", "SCRUM"]),
            ("Outils", "Tools", ["VS Code", "Rider", "Postman", "Insomnia", "Notion", "Confluence", "GitHub Copilot", "Claude", "ChatGPT"])
        };

        var order = 0;
        foreach (var (nameFr, nameEn, skills) in categories)
        {
            var category = new SkillCategory
            {
                Id = Guid.NewGuid(),
                NameFr = nameFr,
                NameEn = nameEn,
                DisplayOrder = order++
            };
            context.SkillCategories.Add(category);

            var skillOrder = 0;
            foreach (var skillName in skills)
            {
                context.Skills.Add(new Skill
                {
                    Id = Guid.NewGuid(),
                    Name = skillName,
                    CategoryId = category.Id,
                    DisplayOrder = skillOrder++
                });
            }
        }
    }

    private async Task SeedSoftSkillsAsync(CancellationToken cancellationToken)
    {
        if (await context.SoftSkills.AnyAsync(cancellationToken))
            return;

        var softSkills = new[]
        {
            ("Esprit d'analyse", "Analytical thinking"),
            ("Communication", "Communication"),
            ("Collaboration Dev/QA", "Dev/QA Collaboration"),
            ("Adaptabilité", "Adaptability"),
            ("Autonomie", "Autonomy"),
            ("Résolution de problèmes", "Problem solving"),
            ("Curiosité technique", "Technical curiosity")
        };

        var order = 0;
        foreach (var (nameFr, nameEn) in softSkills)
        {
            context.SoftSkills.Add(new SoftSkill
            {
                Id = Guid.NewGuid(),
                NameFr = nameFr,
                NameEn = nameEn,
                DisplayOrder = order++
            });
        }
    }

    private async Task SeedProjectsAsync(CancellationToken cancellationToken)
    {
        if (await context.Projects.AnyAsync(cancellationToken))
            return;

        context.Projects.Add(new Project
        {
            Id = Guid.NewGuid(),
            Name = "Tily",
            DescriptionFr = "Un terminal Windows pour suivre plusieurs agents Claude Code à la fois, avec vue Git, worktrees et navigateur intégré.",
            DescriptionEn = "A Windows terminal to keep track of several Claude Code agents at once, with a Git view, worktrees and a built-in browser.",
            Technologies = ".NET 10,WinUI 3,React 19,TypeScript,Tailwind CSS",
            GithubUrl = "https://github.com/MaximeRazafinjato/tily",
            ImageUrl = "/images/tily.webp",
            FeaturesFr = "[\"Workspaces, onglets et terminaux côte à côte\",\"Suivi des agents Claude Code et notifications\",\"Vue Git, pull requests et worktrees\",\"Navigateur intégré, pilotable par Claude Code\"]",
            FeaturesEn = "[\"Workspaces, tabs and split terminals\",\"Claude Code agent tracking and notifications\",\"Git view, pull requests and worktrees\",\"Built-in browser that Claude Code can drive\"]",
            DisplayOrder = 0
        });
    }
}
