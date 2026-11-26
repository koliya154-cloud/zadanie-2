var body = document.querySelector('body');
var input = document.querySelector('.input');
var textarea = document.querySelector('#disc');
var button = document.querySelector('.createButton');
var newProject = document.querySelector('.new');
var progressProject = document.querySelector('.progress');
var succesProject = document.querySelector('.succes');
var projectList = document.querySelector('.project-list');
var projectListProgress = document.querySelector('.project-progress');
var projectListSucces = document.querySelector('.project-success');
button === null || button === void 0 ? void 0 : button.addEventListener('click', function () {
    if (input && projectList) {
        if (projectList.children.length >= 4) {
            alert('лимит исчерпан!');
            return;
        }
        var li_1 = document.createElement('li');
        var delButton_1 = document.createElement('button');
        delButton_1.textContent = 'Delete';
        var updButton = document.createElement('button');
        updButton.textContent = 'Update';
        var selectButton_1 = document.createElement('select');
        var noneOption_1 = document.createElement('option');
        noneOption_1.value = 'none';
        noneOption_1.textContent = 'New';
        var progressOption = document.createElement('option');
        progressOption.value = 'progress';
        progressOption.textContent = 'Progress';
        var successOption = document.createElement('option');
        successOption.value = 'success';
        successOption.textContent = 'Success';
        selectButton_1.append(noneOption_1, progressOption, successOption);
        var project_1 = document.createElement('div');
        project_1.style.paddingTop = '10px';
        project_1.textContent = input.value;
        if (input.value.trim() === '') {
            return;
        }
        ;
        li_1.append(project_1, delButton_1, updButton, selectButton_1);
        projectList.append(li_1);
        input.value = '';
        delButton_1.addEventListener('click', function () {
            var _a;
            var answer = confirm('sure?');
            if (answer) {
                (_a = delButton_1.closest('li')) === null || _a === void 0 ? void 0 : _a.remove();
                return;
            }
            else {
                return;
            }
        });
        updButton.addEventListener('click', function () {
            var question = prompt("\u0445\u043E\u0442\u0438\u0442\u0435 \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0441\u0442: " + project_1.textContent);
            if (question === null || question.trim() === '') {
                return;
            }
            project_1.textContent = question;
        });
        selectButton_1.addEventListener('change', function () {
            if (selectButton_1.value === 'progress' && projectListProgress) {
                if (projectListProgress.children.length >= 4) {
                    alert('Progress is full!');
                    return;
                }
                projectListProgress.append(li_1);
                noneOption_1.style.display = 'none';
            }
            else if (selectButton_1.value === 'success' && projectListSucces) {
                if (projectListSucces.children.length >= 4) {
                    alert('Success is full!');
                    return;
                }
                projectListSucces.append(li_1);
                noneOption_1.style.display = 'none';
            }
            ;
        });
    }
});
