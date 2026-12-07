class GitHubReporter {
    constructor(userName, name, bio, followers, publicRepos,
        repoShown, totalStarsShownRepo, mostStarredRepo, recentlyUpdatedRepo) {

        this.Username = userName;
        this.Name = name;
        this.Bio = bio;
        this.Followers = followers;
        this.PublicRepos = publicRepos;
        this.RepoShown = repoShown;
        this.TotalStarsShownRepo = totalStarsShownRepo;
        this.MostStarredRepo = mostStarredRepo;
        this.RecentlyUpdatedRepo = recentlyUpdatedRepo;
    }

    showResult() {
        console.log('-------------------------------------------------');
        console.log('GITHUB PROFILE REPORT');
        console.log('-------------------------------------------------');
        console.log('Username: ' + this.Username);
        console.log('Name: ' + this.Name);
        console.log('Bio: ' + this.Bio);
        console.log('Followers: ' + this.Followers);
        console.log('Public repository on GitHub: ' + this.PublicRepos);
        console.log('Repositories shown: ' + this.RepoShown);

        console.log('RECENTLY UPDATED REPOSITORIES');
        console.log('--------------------------------------------------');
        console.log(this.RecentlyUpdatedRepo);

        console.log('--------------------------------------------------');
        console.log('Total stars shown in repository: ' + this.TotalStarsShownRepo);
        console.log('Most starred shown repository: ' + this.MostStarredRepo);
    }
}


async function getGitHubRepos(username) {

    try {
        // Fetch GitHub user information
        let getGitHubUser = await fetch(
            `https://api.github.com/users/${username}`
        );

        // Fetch repositories
        let getGitHubRepos = await fetch(
            `https://api.github.com/users/${username}/repos?per_page=10&sort=updated`
        );

        // Check for errors
        if (!getGitHubUser.ok) {
            throw new Error(`User error: ${getGitHubUser.status}`);
        }

        if (!getGitHubRepos.ok) {
            throw new Error(`Repository error: ${getGitHubRepos.status}`);
        }

        // Convert responses to JSON
        let userResponse = await getGitHubUser.json();
        let response = await getGitHubRepos.json();

        // Sort repositories by recently updated
        response.sort((a, b) => {
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        // Calculate total stars
        let totalStars = response.reduce((sum, repo) => {
            return sum + repo.stargazers_count;
        }, 0);

        // Find most starred repository
        let mostStarred = response.reduce((current, max) => {
            return current.stargazers_count > max.stargazers_count
                ? current
                : max;
        }, response[0]);

        // Create a new object
        let devOne = new GitHubReporter(
            userResponse.login,
            userResponse.name,
            userResponse.bio,
            userResponse.followers,
            userResponse.public_repos,
            response.length,
            totalStars,
            mostStarred ? mostStarred.name : 'No repositories',
            response.map(repo => repo.name)
        );

        // Display report
        devOne.showResult();

        // Return the object if needed later
        return devOne;

    } catch (error) {
        console.error('Something went wrong:', error.message);
    }
}


// Call the function with different usernames

getGitHubRepos('gaearon');

getGitHubRepos('torvalds');

getGitHubRepos('octocat');
