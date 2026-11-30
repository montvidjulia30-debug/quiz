(function () {
    const Result = {
        init() {
            const url = new URL(location.href);
            const id = url.searchParams.get('id');

            document.getElementById('result-score').innerText =
                url.searchParams.get('score') + '/' + url.searchParams.get('total');

            document.getElementById('correct-answers').href = 'Correct-answers.html?id=' + id;
        }
    };

    Result.init();
})();