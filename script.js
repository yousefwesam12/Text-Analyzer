const textInput = document.getElementById('text-input');
const charactersCount = document.getElementById('characters-count');
const wordsCount = document.getElementById('words-count');
const uniqueWordsCount = document.getElementById('unique-words-count');
const analyzeBtn = document.getElementById('analyze-btn');
const longestWord = document.getElementById('longest-word');
const clearBtn = document.getElementById('clear-btn');
const wordsList = document.getElementById('words-list');
const toggleThemeBtn = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.header i');

const SplitWords = (text) => 
{
    return text.length === 0? [] : text.split(/\s+/);
}

const getUnqiueWords = (text) =>
{
    const UniqueWords = new Set();

    const words = SplitWords(text);

    for (const word of words)
    {
        UniqueWords.add(word.toLowerCase());
    }

    return UniqueWords;
}


const countUniqueWords = (text) => 
{
    return getUnqiueWords(text).size;
}


const countWords = (text) => 
{
    return SplitWords(text).length;
}

const countCharacters = (text) =>
{
    let counter = 0;

    for(const c of text)
    {
        if (c != ' ')
        {
            counter++;
        }
    }
    return counter;
}

const getLongestWord = (text) =>
{
    const wordsArray = SplitWords(text);

    if(wordsArray.length === 0)
    {
        return '-';
    }

    let longestWord = wordsArray[0];

    for (let i = 0; i < wordsArray.length; i++)
    {
        if(wordsArray[i].length > longestWord.length)
        {
            longestWord = wordsArray[i];
        }
    }
    return longestWord;
}

const updateCharactersCount = (text) =>
{
    charactersCount.textContent = countCharacters(text);
}

const updateWordsCount = (text) =>
{
    wordsCount.textContent = countWords(text);
}

const updateUniqueWordsCount = (text) =>
{
    uniqueWordsCount.textContent = countUniqueWords(text);
}

const updateLongestWord = (text) =>
{
    longestWord.textContent = getLongestWord(text);
}

const getUniqueWordsList = (text) => 
{
     if (text === '') return '';

    const uniqueWordsMap = new Map();
    const words = SplitWords(text);

    for (const word of words)
    {
        const key = word.toLowerCase();

        if (!uniqueWordsMap.has(key))
        {
            uniqueWordsMap.set(key, word);
        }
    }

    const uniqueWordsArray = Array.from(uniqueWordsMap.values());

    return uniqueWordsArray.sort((a, b) => 
        a.localeCompare(b)
    ).join(' ');
}

const updateUniqueWordsList = (text) => 
{
    const wordsListText = getUniqueWordsList(text);

    wordsList.innerText = wordsListText === ''? 'Your analyzed words will appear here...' : wordsListText;
}

const clearButtonHandler = () => 
{
    textInput.value = '';
    textareaInputChangedHandler();
    wordsList.innerText = 'Your analyzed words will appear here...';
}

const textareaInputChangedHandler = () =>
{
    const textInputValue = textInput.value.trim();
    updateCharactersCount(textInputValue);
    updateWordsCount(textInputValue);
    updateUniqueWordsCount(textInputValue);
    updateLongestWord(textInputValue);
}

const analyzeButtonHandler = () => 
{
    const textInputValue = textInput.value.trim();
    updateUniqueWordsList(textInputValue);
}

const toggleThemeHandler = () => 
{
    themeIcon.classList.toggle('bx-moon');
    themeIcon.classList.toggle('bx-sun');

    const ariaLabel = themeIcon.parentElement.getAttribute('aria-label');

    if(ariaLabel == 'Switch to dark mode')
    {
        themeIcon.parentElement.setAttribute('aria-label', ariaLabel.replace('dark', 'light'));
    }
    else
    {
        themeIcon.parentElement.setAttribute('aria-label', ariaLabel.replace('light', 'dark'))
    }

    document.body.classList.toggle('dark-mode');
}

textInput.addEventListener('input', textareaInputChangedHandler);
clearBtn.addEventListener('click', clearButtonHandler);
analyzeBtn.addEventListener('click', analyzeButtonHandler);
toggleThemeBtn.addEventListener('click', toggleThemeHandler);