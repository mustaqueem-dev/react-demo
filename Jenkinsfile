@Library('Shared') _

pipeline {
    agent {
        label 'agent-vinod'
    }

    options {
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
        disableConcurrentBuilds()
        // timestamps() // Agar Jenkins mein Timestamper plugin installed ho toh uncomment karein
    }

    environment {
        APP_NAME          = 'react-demo'
        REPO_URL          = 'https://github.com/mustaqueem-dev/react-demo.git'
        BRANCH            = 'main'
        DOCKERHUB_CRED_ID = 'dockerhub-cred'
        IMAGE_TAG         = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Init') {
            steps {
                echo "Starting pipeline for ${env.APP_NAME} | Build #${env.BUILD_NUMBER}"
                // hello() // Agar apna purana test function bhi call karna ho
            }
        }

        stage('Code Checkout') {
            steps {
                cloneCode(
                    url: env.REPO_URL,
                    branch: env.BRANCH
                )
            }
        }

        stage('Install & Lint') {
            steps {
                echo '[PLACEHOLDER] Installing dependencies and running linter (e.g., npm ci && npm run lint)'
            }
        }

        stage('Unit Tests') {
            steps {
                echo '[PLACEHOLDER] Running unit tests and generating coverage report (e.g., npm test -- --coverage)'
            }
        }

        stage('Code Quality / SAST') {
            steps {
                echo '[PLACEHOLDER] Running static code analysis / SonarQube scan and checking Quality Gate'
            }
        }

        stage('Docker Build') {
            steps {
                dockerBuild(
                    imageName: env.APP_NAME,
                    imageTag: env.IMAGE_TAG,
                    dockerfile: 'Dockerfile',
                    context: '.'
                )
            }
        }

        stage('Image Security Scan') {
            steps {
                echo "[PLACEHOLDER] Scanning ${env.APP_NAME}:${env.IMAGE_TAG} for vulnerabilities (e.g., Trivy scan)"
            }
        }

        stage('Docker Hub Push') {
            steps {
                dockerPush(
                    imageName: env.APP_NAME,
                    imageTag: env.IMAGE_TAG,
                    credentialsId: env.DOCKERHUB_CRED_ID,
                    pushLatest: true
                )
            }
        }

        stage('Deploy to Staging') {
            steps {
                echo "[PLACEHOLDER] Deploying ${env.APP_NAME}:${env.IMAGE_TAG} to Staging environment"
            }
        }

        stage('Staging Smoke Test') {
            steps {
                echo '[PLACEHOLDER] Running health checks and smoke tests on Staging URL'
            }
        }

        stage('Production Approval') {
            when {
                expression { env.BRANCH == 'main' }
            }
            steps {
                echo '[PLACEHOLDER] Manual approval gate (real prod mein yahan input step lagta hai)'
                // input message: "Deploy ${env.APP_NAME}:${env.IMAGE_TAG} to Production?", ok: 'Deploy'
            }
        }

        stage('Deploy to Production') {
            steps {
                dockerDeploy(
                    composeFile: 'docker-compose.yml',
                    imageTag: env.IMAGE_TAG,
                    pullImages: false
                )
            }
        }

        stage('Post-Deploy Health Check') {
            steps {
                echo '[PLACEHOLDER] Checking production endpoint health and monitoring alerts'
            }
        }
    }

    post {
        always {
            echo "Pipeline finished for ${env.APP_NAME} #${env.BUILD_NUMBER} - Status: ${currentBuild.currentResult}"
            // cleanWs() // Agar Workspace Cleanup plugin installed ho toh uncomment karein
        }
        success {
            echo '[PLACEHOLDER] Sending SUCCESS notification to Slack / Email'
        }
        failure {
            echo '[PLACEHOLDER] Sending FAILURE notification to Slack / Email and triggering rollback alert'
        }
    }
}
