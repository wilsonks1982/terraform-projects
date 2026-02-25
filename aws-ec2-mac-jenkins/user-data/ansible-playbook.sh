#!/bin/bash

# Install Homebrew
if ! command -v brew &> /dev/null
then
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    eval "$(/opt/homebrew/bin/brew shellenv)"
fi
# Update Homebrew
brew update

# Upgrade any outdated packages
brew upgrade

# Clean up any old versions
brew cleanup

# Install Git
if ! command -v git &> /dev/null
then
    brew install git
fi
# Configure Git (replace with your details)
git config --global user.name "Your Name"
git config --global user.email "<your_email@example.com>"
git config --global color.ui auto
git config --global core.editor "nano"
git config --global credential.helper osxkeychain
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global fetch.prune true
git config --global alias.st status
git config --global alias.ci commit
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.last 'log -1 HEAD'
git config --global alias.unstage 'reset HEAD --'
git config --global alias.visual '!gitk'
git config --global alias.lg "log --color --graph --pretty=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --abbrev-commit"
git config --global alias.lol "log --graph --decorate --oneline --all"
git config --global alias.df difff
git config --global alias.dc 'diff --cached'
git config --global alias.dca 'diff --cached'
git config --global alias.pom 'push origin main'
git config --global alias.pomf 'push origin main --force'
git config --global alias.som 'status -sb'
git config --global alias.somf 'status -sb --force'
git config --global alias.amend 'commit --amend --no-edit'
git config --global alias.uncommit 'reset --soft HEAD~1'
git config --global alias.rbi 'rebase -i'
git config --global alias.rbc 'rebase --continue'
git config --global alias.rba 'rebase --abort'
git config --global alias.cp 'cherry-pick'
git config --global alias.cpc 'cherry-pick --continue'
git config --global alias.cpa 'cherry-pick --abort'
git config --global alias.wip 'commit -a -m "WIP"'
git config --global alias.wipf 'commit -a -m "WIP" --force'
git config --global alias.alias '!git config --get-regexp ^alias\\. | cut -c 7-'
git config --global alias.aliass '!git config --get-regexp ^alias\\. | cut -c 7- | sort'
git config --global alias.cleanup '!git remote prune origin && git fetch --prune && git gc --aggressive --prune=now'
git config --global alias.recent '!git for-each-ref --sort=-committerdate refs/heads/ --format="%(refname:short)" | head -10'
git config --global alias.rrecent '!git for-each-ref --sort=-committerdate refs/remotes/ --format="%(refname:short)" | head -10'
git config --global alias.lg10 "log -10 --color --graph --pretty=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --abbrev-commit" # Last 10 commits
git config --global alias.lol10 "log -10 --graph --decorate --oneline --all" # Last 10 commits
git config --global alias.lg20 "log -20 --color --graph --pretty=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --abbrev-commit" # Last 20 commits
git config --global alias.lol20 "log -20 --graph --decorate --oneline --all" # Last 20 commits
git config --global alias.lg50 "log -50 --color --graph --pretty=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --abbrev-commit" # Last 50 commits
git config --global alias.lol50 "log -50 --graph --decorate --oneline --all" # Last 50 commits

# Install NVM (Node Version Manager)
if [ ! -d "/Users/ec2-user/.nvm" ]; then
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
    export NVM_DIR="/Users/ec2-user/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
    [ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion
fi
# Install latest Node.js LTS
nvm install 20.12.2 # Replace with the latest LTS version if needed
nvm use 20.12.2
nvm alias default 20.12.2

# Verify Node.js and npm installation
node -v
npm -v


# Install JENV
if [ ! -d "/Users/ec2-user/.jenv" ]; then
    git clone https://github.com/jenv/jenv.git /Users/ec2-user/.jenv
    echo 'export PATH="$HOME/.jenv/bin:$PATH"' >> /Users/ec2-user/.zprofile
    echo 'eval "$(jenv init -)"' >> /Users/ec2-user/.zprofile
    source /Users/ec2-user/.zprofile
fi

# Install Java (Corretto 8, 11, 17, 21)
brew install --cask corretto8
brew install --cask corretto11
brew install --cask corretto17
brew install --cask corretto21
jenv add /Library/Java/JavaVirtualMachines/amazon-corretto-8.jdk/Contents/Home
jenv add /Library/Java/JavaVirtualMachines/amazon-corretto-11.jdk/Contents/Home
jenv add /Library/Java/JavaVirtualMachines/amazon-corretto-17.jdk/Contents/Home
jenv add /Library/Java/JavaVirtualMachines/amazon-corretto-21.jdk/Contents/Home
jenv global 17


# Verify Java installation
jenv versions
java -version
javac -version

# Install Jenkins
brew install jenkins-lts
brew services start jenkins-lts

# Wait for Jenkins to start
sleep 30

# Print the initial admin password
cat /Users/ec2-user/.jenkins/secrets/initialAdminPassword > /var/tmp/jenkins_initial_admin_password.txt

# Install Docker
if ! command -v docker &> /dev/null
then
    brew install --cask docker
fi
open /Applications/Docker.app

# Wait for Docker to start
sleep 30

# Add ec2-user to the docker group
sudo dscl . -append /Groups/docker GroupMembership ec2-user

# Verify Docker installation
docker --version
docker run hello-world



# Install Unity Hub for automated Unity Android builds.
if [ ! -d "/Applications/Unity Hub.app" ]; then
    brew install --cask unity-hub
fi

# Login to Unity (replace with your Unity credentials)
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub --user wilsonks@gmail.com --password <your_password>

# brew install sttz/tap/install-unity
# /opt/homebrew/bin/install-unity --version 2022.3.22f1 --changeset 9f3f6b8e5b7d --childModules --install-location /Applications/Unity
# /opt/homebrew/bin/install-unity --list-versions

    
# Install Unity Editor version 2022.3.22f1
# Android Build Support and SDK/NDK tools are installed for your Unity Editor version
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install --version 2022.3.22f1 --changeset 9f3f6b8e5b7d --childModules
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module android
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module ios
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module webgl
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module linux-il2cpp
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module mac-il2cpp
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module windows-il2cpp
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless install-modules --version 2022.3.22f1 --module documentation

# Verify Unity installation
/Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless editors -list

# Sample command to create a new Unity project (uncomment to use)
# /Applications/Unity\ Hub.app/Contents/MacOS/Unity\ Hub -- --headless create -p ~/UnityProjects/MyNewProject -t 2D -v 2022.3.22f1

#Build and run Unity project from command line (example)
/Applications/Unity/Hub/Editor/2022.3.22f1/Unity.app/Contents/MacOS/Unity -quit -batchmode -nographics -projectPath ~/unity-table-poker -buildTarget Android -executeMethod BuildScript.BuildAndroid -customBuildPath ~/Builds/Android/TablePoker.apk -logFile ~/Builds/Android/build.log



# Install Android Studio
if [ ! -d "/Applications/Android Studio.app" ]; then
    brew install --cask android-studio
fi

# Install Android Studio SDK components
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-sdk
/Applications/Android\ Studio.app/Contents/MacOS/studio && sleep 60 && osascript -e 'quit app "Android Studio"'
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-ndk
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-platform-tools
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-build-tools
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-emulator
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-system-images
yes | /Applications/Android\ Studio.app/Contents/MacOS/studio --install-licenses
/Applications/Android\ Studio.app/Contents/MacOS/studio && sleep 60 && osascript -e 'quit app "Android Studio"'
/Users/ec2-user/Library/Android/sdk/tools/bin/sdkmanager --update
/Users/ec2-user/Library/Android/sdk/tools/bin/sdkmanager "platforms;android-33" "platforms;android-32" "platforms;android-31" "platforms;android-30" "platforms;android-29" "platforms;android-28" "platforms;android-27" "platforms;android-26" "platforms;android-25" "platforms;android-24" "platforms;android-23" "platforms;android-22" "platforms;android-21"
/Users/ec2-user/Library/Android/sdk/tools/bin/sdkmanager "build-tools;33.0.0" "build-tools;32.0.0" "build-tools;31.0.0" "build-tools;30.0.3" "build-tools;29.0.3" "build-tools;28.0.3" "build-tools;27.0.3" "build-tools;26.0.3" "build-tools;25.0.3" "build-tools;24.0.3" "build-tools;23.0.3" "build-tools;22.0.1" "build-tools;21.1.2"
/Users/ec2-user/Library/Android/sdk/tools/bin/sdkmanager "emulator"
/Users/ec2-user/Library/Android/sdk/tools/bin/sdkmanager    "system-images;android-33;google_apis;x86_64" "system-images;android-32;google_apis;x86_64" "system-images;android-31;google_apis;x86_64" "system-images;android-30;google_apis;x86_64" "system-images;android-29;google_apis;x86_64" "system-images;android-28;google_apis;x86_64" "system-images;android-27;google_apis;x86_64" "system-images;android-26;google_apis;x86_64" "system-images;android-25;google_apis;x86_64" "system-images;android-24;google_apis;x86_64" "system-images;android-23;google_apis;x86_64" "system-images;android-22;google_apis;x86_64" "system-images;android-21;google_apis;x86_64"
/Users/ec2-user/Library/Android/sdk/tools/bin/sdkmanager --licenses 
/Users/ec2-user/Library/Android/sdk/tools/bin/avdmanager create avd -n Pixel_4_API_33 -k "system-images;android-33;google_apis;x86_64" -d "pixel_4" --force

# Set environment variables for Android SDK
echo 'export ANDROID_SDK_ROOT=$HOME/Library/Android/sdk' >> /Users/ec2-user/.zprofile
echo 'export PATH=$PATH:$ANDROID_SDK_ROOT/emulator' >> /Users/ec2-user/.zprofile
echo 'export PATH=$PATH:$ANDROID_SDK_ROOT/tools' >> /Users/ec2-user/.zprofile
echo 'export PATH=$PATH:$ANDROID_SDK_ROOT/tools/bin' >> /Users/ec2-user/.zprofile
echo 'export PATH=$PATH:$ANDROID_SDK_ROOT/platform-tools' >> /Users/ec2-user/.zprofile
source /Users/ec2-user/.zprofile
