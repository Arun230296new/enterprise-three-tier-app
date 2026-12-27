pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        AWS_DEFAULT_REGION = 'ap-southeast-2'
        EXPECTED_ACCOUNT_ID = '239568035114'
        ECR_REGISTRY = '239568035114.dkr.ecr.ap-southeast-2.amazonaws.com'
        FRONTEND_IMAGE = '239568035114.dkr.ecr.ap-southeast-2.amazonaws.com/enterprise-three-tier/frontend'
        BACKEND_IMAGE = '239568035114.dkr.ecr.ap-southeast-2.amazonaws.com/enterprise-three-tier/backend'
        GITOPS_REPO = 'https://github.com/Arun230296new/enterprise-kubernetes-gitops.git'
    }

    stages {
        stage('Checkout Application') {
            steps {
                checkout scm
                script {
                    env.IMAGE_TAG = "${sh(script: 'git rev-parse --short=12 HEAD', returnStdout: true).trim()}-${env.BUILD_NUMBER}"
                }
                echo "Building application image tag: ${IMAGE_TAG}"
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'
                    withSonarQubeEnv('SonarQube') {
                        sh """
                            ${scannerHome}/bin/sonar-scanner \
                              -Dsonar.projectKey=enterprise-three-tier-app \
                              -Dsonar.projectName=enterprise-three-tier-app \
                              -Dsonar.sources=backend/src,frontend/src \
                              -Dsonar.exclusions=**/node_modules/**,**/dist/**
                        """
                    }
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Verify AWS Account') {
            steps {
                sh '''
                    ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
                    echo "Connected AWS account: ${ACCOUNT_ID}"

                    if [ "$ACCOUNT_ID" != "$EXPECTED_ACCOUNT_ID" ]; then
                        echo "ERROR: Unexpected AWS account."
                        exit 1
                    fi
                '''
            }
        }

        stage('Login to Amazon ECR') {
            steps {
                sh '''
                    aws ecr get-login-password --region "$AWS_DEFAULT_REGION" |
                    docker login --username AWS --password-stdin "$ECR_REGISTRY"
                '''
            }
        }

        stage('Build and Push Docker Images') {
            steps {
                sh '''
                    docker build --pull -t "$FRONTEND_IMAGE:$IMAGE_TAG" frontend
                    docker build --pull -t "$BACKEND_IMAGE:$IMAGE_TAG" backend

                    docker push "$FRONTEND_IMAGE:$IMAGE_TAG"
                    docker push "$BACKEND_IMAGE:$IMAGE_TAG"
                '''
            }
        }

        stage('Update GitOps DEV Images') {
            steps {
                withCredentials([string(credentialsId: 'gitops-write-token', variable: 'GITHUB_TOKEN')]) {
                    sh '''
                        rm -rf "$WORKSPACE/gitops"
                        mkdir -p "$WORKSPACE/gitops"

                        cd "$WORKSPACE/gitops"
                        git clone --branch main --single-branch "$GITOPS_REPO" .

                        git config user.name "Jenkins"
                        git config user.email "jenkins@localhost"

                        sed -i "s/^    newTag:.*/    newTag: $IMAGE_TAG/" \
                          applications/frontend/overlays/dev/kustomization.yaml

                        sed -i "s/^    newTag:.*/    newTag: $IMAGE_TAG/" \
                          applications/backend/overlays/dev/kustomization.yaml

                        git add applications/frontend/overlays/dev/kustomization.yaml
                        git add applications/backend/overlays/dev/kustomization.yaml

                        git commit -m "Deploy application image $IMAGE_TAG to DEV"

                        cat > "$WORKSPACE/gitops-askpass.sh" <<'ASKPASS'
#!/bin/sh
case "$1" in
    *Username*) printf '%s\\n' "x-access-token" ;;
    *Password*) printf '%s\\n' "$GITHUB_TOKEN" ;;
esac
ASKPASS

                        chmod 700 "$WORKSPACE/gitops-askpass.sh"
                        GIT_ASKPASS="$WORKSPACE/gitops-askpass.sh" \
                        GIT_TERMINAL_PROMPT=0 \
                        git push origin HEAD:main

                        rm -f "$WORKSPACE/gitops-askpass.sh"
                    '''
                }
            }
        }
    }

    post {
        success {
            echo "Application pipeline succeeded. Images pushed and DEV GitOps tags updated."
            echo "Argo CD is responsible for deploying the updated DEV configuration."
        }
        failure {
            echo "Application pipeline failed. Check the stage logs before retrying."
        }
        always {
            sh 'docker logout "$ECR_REGISTRY" || true'
        }
    }
}
