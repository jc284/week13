# 프로젝트 README

## 공개 주소 및 설정
* 1 공개주소: https://jc284.github.io/week13/index.html
* 2: config.json을 복사 붙여넣기 한 뒤 id를 jc로 변경한다.

## 방명록 코드 정리

### 글 수정
3:<async function updateMessage(id) {
  const message = editInput.value.trim();
  if (!message) {
    notice.textContent = '수정할 내용을 입력하세요.';
    return;
  }
  const rowUrl = bookUrl + '&id=eq.' + id;
  notice.textContent = '수정 중';
  try {
    const response = await fetch(rowUrl, {
      method: 'PATCH',
      headers: { apikey: API_PUBLIC_KEY, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify({ message })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const changed = await response.json();
    if (!changed.length) {
      notice.textContent = '수정된 글이 없습니다. 방명록 태그와 글 번호를 확인하세요.';
      return;
    }
    const rows = await getRows(rowUrl);
    if (rows.length === 1 && rows[0].id === id && rows[0].message === message) {
      notice.textContent = `수정 확인 · 글 번호 ${id}`;
      editInput.value = '';
    } else {
      notice.textContent = '같은 글 번호에서 수정한 내용을 확인할 수 없습니다.';
    }
    await loadMessages();
  } catch (error) {
    notice.textContent = `수정 결과를 확인할 수 없습니다 (${error.message}). 목록 보기를 누르세요.`;
  }
}

### 목록 확인 (`loadMessages`)
목록을 확인하는 코드의 전문이다.

```javascript
async function loadMessages() {
  loadNotice.textContent = '목록 조회 중';
  try {
    const items = await getRows(bookUrl + '&select=id,name,message&order=id.desc&limit=50');
    list.replaceChildren();
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const row = document.createElement('li');
      row.append(`#${item.id} ${item.name} · ${item.message}`);
      row.append(rowButton('수정', item.id, updateMessage), rowButton('삭제', item.id, deleteMessage));
      list.append(row);
    }
    loadNotice.textContent = items.length ? `최근 글 ${items.length}개` : '아직 남긴 글이 없습니다.';
  } catch (error) {
    list.replaceChildren();
    loadNotice.textContent = `목록을 불러오지 못했습니다 (${error.message}). 목록 보기를 다시 누르세요.`;
  }
}
```

목록을 조회하고 출력하는 코드의 전문이다.

### API 요청
```javascript
const response = await fetch(url, { headers: { apikey: API_PUBLIC_KEY }, cache: 'no-store' });
```
캐시를 활용하지 않고 api 키를 읽어온다.

### 목록 읽기 (`loadMessages`)
```javascript
async function loadMessages() {
  loadNotice.textContent = '목록 조회 중';
  try {
    const items = await getRows(bookUrl + '&select=id,name,message&order=id.desc&limit=50');
    list.replaceChildren();
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const row = document.createElement('li');
      row.append(`#${item.id} ${item.name} · ${item.message}`);
      row.append(rowButton('수정', item.id, updateMessage), rowButton('삭제', item.id, deleteMessage));
      list.append(row);
    }
    loadNotice.textContent = items.length ? `최근 글 ${items.length}개` : '아직 남긴 글이 없습니다.';
  } catch (error) {
    list.replaceChildren();
    loadNotice.textContent = `목록을 불러오지 못했습니다 (${error.message}). 목록 보기를 다시 누르세요.`;
  }
}
```
목록을 읽어오는 코드의 전문이다.

4:   try {
    const response = await fetch('./config.json', { cache: 'no-store' });
    if (response.status === 404) {
      status.textContent = '같은 폴더의 config.example.json을 config.json으로 복사하고 설정값을 입력하세요.';
      return false;
    }
    if (!response.ok) throw new Error();

load-config 파일의 요청을 보내는 코드의 전문이다.
const response = await fetch('./config.json', { cache: 'no-store' });에서 비동기로 요청을 보낸 뒤 config.json을 읽고 방명록에 API주소를 보낸다.
만약 config.json에서 id의 대상을 찾을 수 없다면  status.textContent = '같은 폴더의 config.example.json을 config.json으로 복사하고 설정값을 입력하세요.';가 작동되어 에러를 안내한다.

async function loadMessages() {
  loadNotice.textContent = '목록 조회 중';
  try {
    const items = await getRows(bookUrl + '&select=id,name,message&order=id.desc&limit=50');
    list.replaceChildren();
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const row = document.createElement('li');
      row.append(`#${item.id} ${item.name} · ${item.message}`);
      row.append(rowButton('수정', item.id, updateMessage), rowButton('삭제', item.id, deleteMessage));
      list.append(row);
    }
    loadNotice.textContent = items.length ? `최근 글 ${items.length}개` : '아직 남긴 글이 없습니다.';
  } catch (error) {
    list.replaceChildren();
    loadNotice.textContent = `목록을 불러오지 못했습니다 (${error.message}). 목록 보기를 다시 누르세요.`;
  }
}

gusetbook.js의 read 코드의 전문이다.

await response.json()으로 JSON을 객체로 바꾸고, 수정한 뒤 반환된 배열(changed.length)이나 재조회 결과로 실제 반영 여부를 확인한다.
(list.replaceChildren()): 중복 출력이 생기지 않도록 화면의 입력란을 비운다.
(textContent): #config-status, #notice, #load-notice 같은 영역에 조회한 글 수, 성공 여부, 오류 안내를 출력해 사용자에게 결과를 알린다.

index.html에서 다크모드와 클릭 횟수 작동사진
![index.html에서 다크모드와 클릭 횟수 작동사진](screenshots\1.png)
guestbook.html에서 글을 작성하고 조회한 사진
![guestbook.html에서 글을 작성하고 조회한 사진](screenshots\2.png)
guestbook.html에서 글을 작성하고 조회한 사진
![gusetbook.html에서 글을 수정한 사진](screenshots\3.png)