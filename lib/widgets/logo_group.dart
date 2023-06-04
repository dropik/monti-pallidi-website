import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';

class LogoGroup extends StatelessWidget {
  const LogoGroup({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(32, 32, 32, 32),
      child: FittedBox(
        fit: BoxFit.fitHeight,
        child: Image.asset(
          AppLocalizations.of(context).appbar_logo_icon_path,
        ),
      ),
    );
  }
}
