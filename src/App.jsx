function App() {
  const name ="한상헌"
  const food = "치킨";
  const price = 20000;
  const age = 23;
  const fav = "게임"
  const major = "컴퓨터소프트웨어공학과"

  return (
    <div>
      <div className="card">
        <h1>React 시작하기</h1>

        안녕하세요 {name}<p />

        제목 : 오늘의 메뉴<p />
        내용 : 김치볶음밥<p />

        <h1>제목</h1>
        <p>내용</p>

        <img src="dog.jpg" width= {150} alt="강아지" />
      
        <h2>프로필</h2>
        <p>프런트엔드 개발자</p>

        <p>{food}가격은 {price}입니다.</p>
      
        <h2>내 취미</h2>
        <p style={{color:"blue", fontSize:"24px"}}>
          스타일 적용 연습
        </p>
        <ul>
          <li>게임</li>
          <li>영화</li>
          <li>운동</li>
        </ul>

        <h1>내 소개</h1>
        <p>이름 : {name}</p>
        <p>나이 : {age}</p>
        <p>취미 : {fav}</p>
      </div>
      <div style={{
      border:"1px solid gray",
      padding:"20px",
      width:"250px"
      }}>
        <h1>프로필</h1>
        <h2>{name}</h2>
        <p>나이 : {age}</p>
        <p>전공 : {major}</p>

        <h2>좋아하는 것</h2>
        <ul>
          <li>게임</li>
          <li>음악</li>
          <li>영화</li>
        </ul>
      </div>
    </div>
  );
  
}
export default App;