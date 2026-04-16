# Deployment Guide: Citiway Real Estate Website

This guide provides comprehensive instructions on how to deploy your rebranded Citiway Real Estate website. The website is a static site built with HTML, CSS, and JavaScript, making it ideal for deployment on various static site hosting platforms. We will cover three popular and user-friendly options: GitHub Pages, Netlify, and Vercel.

## 1. Introduction

Deploying your website makes it accessible to a global audience. Static site hosting platforms offer excellent performance, security, and cost-effectiveness for websites that don't require server-side processing. This guide will walk you through the steps to get your Citiway Real Estate website live on the internet.

## 2. Prerequisites

Before you begin, ensure you have the following:

*   **Your Website Files**: The `index.html`, `style.css`, `script.js`, and `showcase.html` files (and any other assets like images) from the `citiway-showcase-project.zip` archive.
*   **A GitHub Account**: Essential for version control and integration with most deployment platforms.
*   **Internet Access**: To upload your files and configure deployment settings.

## 3. Deployment Options

### 3.1. GitHub Pages

GitHub Pages is a free hosting service provided by GitHub that allows you to publish websites directly from a GitHub repository. It's an excellent choice for personal, organizational, or project pages.

**Steps to Deploy with GitHub Pages:**

1.  **Create a New GitHub Repository**: 
    *   Go to [GitHub](https://github.com/) and log in to your account.
    *   Click the `+` sign in the top right corner and select `New repository`.
    *   Give your repository a name (e.g., `citiway-real-estate-website`). Make it `public`.
    *   **Important**: If you want to deploy a user or organization site, the repository name must be in the format `username.github.io` or `organization.github.io`.

2.  **Upload Your Website Files**: 
    *   Initialize a Git repository in your local project folder (where your website files are located):
        ```bash
        cd /path/to/your/citiway-website
        git init
        git add .
        git commit -m "Initial commit: Citiway Real Estate Website"
        ```
    *   Connect your local repository to the GitHub repository you just created:
        ```bash
        git remote add origin https://github.com/your-username/your-repository-name.git
        git branch -M main
        git push -u origin main
        ```
    *   Alternatively, you can manually upload the files through the GitHub website interface.

3.  **Enable GitHub Pages**: 
    *   On your GitHub repository page, click on `Settings`.
    *   In the left sidebar, click on `Pages`.
    *   Under `Build and deployment`, select `Deploy from a branch`.
    *   Choose the `main` branch (or `master` if you used that) and the `/ (root)` folder as the source.
    *   Click `Save`.

4.  **Access Your Live Site**: GitHub Pages will build and deploy your site. This usually takes a few minutes. Once deployed, your website will be live at `https://your-username.github.io/your-repository-name/` (or `https://your-username.github.io/` for user/organization sites).

### 3.2. Netlify

Netlify is a popular platform for deploying static sites, offering continuous deployment, custom domains, and a global CDN. It's known for its ease of use and powerful features.

**Steps to Deploy with Netlify:**

1.  **Create a Netlify Account**: 
    *   Go to [Netlify](https://www.netlify.com/) and sign up for a free account (you can use your GitHub account).

2.  **Connect to Git Provider**: 
    *   Once logged in, click on `Add new site` -> `Import an existing project`.
    *   Select `GitHub` (or your preferred Git provider) and authorize Netlify.

3.  **Choose Your Repository**: 
    *   Select the `citiway-real-estate-website` repository from your list.

4.  **Configure Build Settings**: 
    *   Netlify will automatically detect that it's a static site. For `Base directory`, leave it blank. For `Build command`, leave it blank. For `Publish directory`, leave it blank or set it to `./` if prompted.
    *   Click `Deploy site`.

5.  **Access Your Live Site**: Netlify will deploy your site and provide you with a unique URL (e.g., `https://random-name-12345.netlify.app`). You can change this URL later in the site settings.

### 3.3. Vercel

Vercel is another excellent platform for deploying static sites and serverless functions, offering a seamless developer experience and high-performance hosting.

**Steps to Deploy with Vercel:**

1.  **Create a Vercel Account**: 
    *   Go to [Vercel](https://vercel.com/) and sign up for a free account (you can use your GitHub account).

2.  **Import Git Repository**: 
    *   Once logged in, click on `New Project`.
    *   Select `Import Git Repository` and choose your `citiway-real-estate-website` repository from GitHub.

3.  **Configure Project**: 
    *   Vercel will automatically detect the project type. For `Root Directory`, leave it as default. For `Build and Output Settings`, leave them as default (no build command or output directory needed for a simple static site).
    *   Click `Deploy`.

4.  **Access Your Live Site**: Vercel will deploy your site and provide you with a unique URL (e.g., `https://your-project-name-xxxx.vercel.app`).

## 4. Custom Domains

All three platforms allow you to connect a custom domain (e.g., `www.citiway.com`) to your deployed website. The process generally involves:

1.  **Purchasing a Domain**: If you don't already have one, purchase a domain from a domain registrar (e.g., GoDaddy, Namecheap).
2.  **Configuring DNS Records**: In your hosting platform's settings (GitHub Pages, Netlify, or Vercel), you will find instructions on how to update your domain's DNS records (usually CNAME or A records) to point to their servers.
3.  **Adding Domain to Platform**: Add your custom domain to your project settings on the chosen hosting platform.

Refer to the specific documentation of each platform for detailed instructions on custom domain setup.

## 5. Conclusion

You now have multiple options to deploy your Citiway Real Estate website. Choose the platform that best suits your needs and preferences. Each platform offers a robust and efficient way to host your static site, ensuring it's fast, secure, and globally accessible.

Should you encounter any issues or require further assistance during the deployment process, feel free to ask!

---

**Author**: Manus AI
**Date**: April 16, 2026

### References

[1] GitHub Pages. *About GitHub Pages*. [https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)
[2] Netlify. *Deploy your first site*. [https://docs.netlify.com/get-started/deploy-sites/](https://docs.netlify.com/get-started/deploy-sites/)
[3] Vercel. *Deploying a Project*. [https://vercel.com/docs/deployments/deploying-a-project](https://vercel.com/docs/deployments/deploying-a-project)
