import MemberList from "./_components/MemberList/MemberList";
import InviteMenu from "./_components/InviteMenu/InviteMenu";
import ButtonContainer from "./_components/ButtonContainer/ButtonContainer";
const Member = () => {
  return (
    <div className="mbr_body">
      <MemberList></MemberList>
      <ButtonContainer />
      <InviteMenu />
    </div>
  );
};

export default Member;
