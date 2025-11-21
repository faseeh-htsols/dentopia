import Container from "@/components/container";
import HeadingTwo from "@/components/headingtwo";
import React from "react";

function Terms() {
  return (
    <div className="py-10 bg-tertiary">
      <Container>
        <div>
          <HeadingTwo className="text-primary">Terms & Conditions</HeadingTwo>
          <ul className="space-y-2 list-disc text-black text-lg list-inside">
            <li>Free audit available for UK dental practices only.</li>
            <li>
              20% discount applies to new website design projects confirmed
              by [insert date].
            </li>
            <li>Discount cannot be combined with other promotions.</li>
            <li>Offer valid upon signed agreement and deposit.</li>
            <li>
              Dentopia reserves the right to amend or withdraw the promotion at
              any time.
            </li>
          </ul>
        </div>
      </Container>
    </div>
  );
}

export default Terms;
