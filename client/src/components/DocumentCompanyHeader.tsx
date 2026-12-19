type DocumentCompanyHeaderProps = {
  company: {
    logoDataUrl?: string | null;
    businessName?: string | null;
    rif?: string | null;
    address?: string | null;
    phone1?: string | null;
    phone2?: string | null;
    email?: string | null;
    website?: string | null;
  };
  rifLabel: string;
};

export function DocumentCompanyHeader({ company, rifLabel }: DocumentCompanyHeaderProps) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: company.logoDataUrl ? "minmax(0, 30%) minmax(0, 1fr)" : "minmax(0, 1fr)",
      columnGap: "clamp(0.75rem, 2vw, 1.5rem)",
      alignItems: "center",
      breakInside: "avoid",
      marginBottom: "1.5rem",
      paddingBottom: "1rem",
      borderBottom: "1px solid #333",
    }}>
      {company.logoDataUrl && (
        <img
          src={company.logoDataUrl}
          alt="Logo de la empresa"
          style={{
            display: "block",
            justifySelf: "center",
            width: "100%",
            maxWidth: "200px",
            height: "auto",
            maxHeight: "90px",
            objectFit: "contain",
          }}
        />
      )}
      <div style={{ minWidth: 0, fontSize: "10px", lineHeight: 1.6, textAlign: "left", overflowWrap: "anywhere" }}>
        {company.businessName?.trim() && (
          <div style={{ fontSize: "12px", fontWeight: "bold", lineHeight: 1.25, marginBottom: "2px" }}>{company.businessName.trim()}</div>
        )}
        <div><strong>{rifLabel}:</strong> {company.rif}</div>
        <div><strong>Dirección Fiscal:</strong> {company.address}</div>
        <div><strong>Teléfonos:</strong> {company.phone1}{company.phone2 ? ` / ${company.phone2}` : ""}</div>
        <div><strong>E-mail:</strong> {company.email}</div>
        <div><strong>Website:</strong> {company.website}</div>
      </div>
    </div>
  );
}
