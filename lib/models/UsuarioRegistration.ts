export type UsuarioRegistrationFields = {
  nome: string;
  telefone: string;
  email: string;
  organizacao: string;
  password: string;
  confirmPassword: string;
};

export type UsuarioRegistrationErrors = Partial<{
  nome: string;
  telefone: string;
  email: string;
  password: string;
  confirmPassword: string;
}>;

const TELEFONE_REGEX = /^\(\d{2}\) \d{5}-\d{4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class UsuarioRegistration {
  public readonly nome: string;
  public readonly telefone: string;
  public readonly email: string;
  public readonly organizacao: string;
  public readonly password: string;
  public readonly confirmPassword: string;
  private validationErrors: UsuarioRegistrationErrors = {};

  constructor(fields: UsuarioRegistrationFields) {
    this.nome = fields.nome;
    this.telefone = fields.telefone;
    this.email = fields.email;
    this.organizacao = fields.organizacao;
    this.password = fields.password;
    this.confirmPassword = fields.confirmPassword;
  }

  public validate() {
    this.validationErrors = {};

    if (this.nome.trim().length < 2) {
      this.validationErrors.nome = "Informe um nome válido.";
    }

    if (!TELEFONE_REGEX.test(this.telefone)) {
      this.validationErrors.telefone = "Telefone deve seguir o formato (XX) XXXXX-XXXX.";
    }

    if (this.email.length > 0 && !EMAIL_REGEX.test(this.email)) {
      this.validationErrors.email = "Informe um e-mail válido ou deixe em branco.";
    }

    if (this.password.length < 8) {
      this.validationErrors.password = "A senha deve ter pelo menos 8 caracteres.";
    }

    if (this.password !== this.confirmPassword) {
      this.validationErrors.confirmPassword = "As senhas devem coincidir.";
    }

    return Object.keys(this.validationErrors).length === 0;
  }

  public get errors() {
    return this.validationErrors;
  }

  public toPayload() {
    return {
      nome: this.nome,
      organizacao: this.organizacao,
      email: this.email,
      telefone: this.telefone,
      senha: this.password,
    };
  }
}
