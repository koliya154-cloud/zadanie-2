let body = document.querySelector('body');
let input = document.querySelector<HTMLInputElement>('.input');
let textarea = document.querySelector<HTMLTextAreaElement>('#disc');
const button = document.querySelector<HTMLButtonElement>('.createButton');

let newProject = document.querySelector<HTMLDivElement>('.new');
let progressProject = document.querySelector<HTMLDivElement>('.progress');
let succesProject = document.querySelector<HTMLDivElement>('.succes');

let projectList = document.querySelector('.project-list');
let projectListProgress = document.querySelector('.project-progress');
let projectListSucces = document.querySelector('.project-success');


button?.addEventListener('click', () => {
    if (input && projectList) {

        if (projectList.children.length >= 4) {
            alert('лимит исчерпан!')
            return;
        }

        let li = document.createElement('li');

        let delButton = document.createElement('button');
        delButton.textContent = 'Delete';

        let updButton = document.createElement('button');
        updButton.textContent = 'Update';

        let selectButton = document.createElement('select');

        let noneOption = document.createElement('option');
        noneOption.value = 'none';
        noneOption.textContent = 'New';

        let progressOption = document.createElement('option');
        progressOption.value = 'progress';
        progressOption.textContent = 'Progress';

        let successOption = document.createElement('option');
        successOption.value = 'success';
        successOption.textContent = 'Success';

        selectButton.append(noneOption, progressOption, successOption);

        let project = document.createElement('div');
        project.style.paddingTop = '10px';

        project.textContent = input.value;

        if (input.value.trim() === '') {
            return;
        };

        li.append(project, delButton, updButton, selectButton);
        projectList.append(li);
        input.value = '';

        delButton.addEventListener('click', () => {
            const answer = confirm('sure?');

            if (answer) {
                delButton.closest('li')?.remove();
                return;
            } else {
                return;
            }
        });

        updButton.addEventListener('click', () => {
            const question = prompt(`хотите заменить текст: ${project.textContent}`);

            if (question === null || question.trim() === '') {
                return;
            }
            project.textContent = question;
        })

        selectButton.addEventListener('change', () => {

            if (selectButton.value === 'progress' && projectListProgress) {

                if (projectListProgress.children.length >= 4) {
                    alert('Progress is full!');
                    return;
                }

                projectListProgress.append(li);

                noneOption.style.display = 'none';

            } else if (selectButton.value === 'success' && projectListSucces) {

                if (projectListSucces.children.length >= 4) {
                    alert('Success is full!');
                    return;
                }
                projectListSucces.append(li);
                noneOption.style.display = 'none';

            };
        });
    }
});